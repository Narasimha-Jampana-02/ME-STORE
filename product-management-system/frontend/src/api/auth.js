import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as updateAuthProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

export function waitForAuthUser() {
  if (auth.currentUser) {
    return Promise.resolve(auth.currentUser);
  }
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_ -]{3,30}$/;

function formatAuthError(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    default:
      return error?.message || "Authentication failed.";
  }
}

export async function loginUser(emailInput, password) {
  if (typeof emailInput !== "string" || !EMAIL_REGEX.test(emailInput.trim())) {
    throw new Error("Please enter a valid email address.");
  }
  const email = emailInput.trim().toLowerCase();

  let credential;
  try {
    credential = await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw new Error(formatAuthError(error));
  }
  const firebaseUser = credential.user;
  const userSnap = await getDoc(doc(db, "users", firebaseUser.uid));
  const profile = userSnap.exists() ? userSnap.data() : {};

  const token = await firebaseUser.getIdToken();
  return {
    access_token: token,
    user: {
      id: firebaseUser.uid,
      username: profile.username || firebaseUser.displayName || email.split("@")[0],
      email: firebaseUser.email || email,
      role: profile.role || "customer",
      name: profile.name || profile.username || firebaseUser.displayName || "",
      mobile: profile.mobile || "",
      gender: profile.gender || "",
      address: profile.address || "",
    },
  };
}

export async function registerUser(details) {
  if (typeof details?.email !== "string" || !EMAIL_REGEX.test(details.email.trim())) {
    throw new Error("Please enter a valid email address.");
  }
  const email = details.email.trim().toLowerCase();
  if (email.endsWith("@gmai.com") || email.endsWith("@gmial.com")) {
    throw new Error("Did you mean @gmail.com? Please check your email spelling.");
  }
  const username = typeof details?.username === "string" ? details.username.trim() : "";
  if (!USERNAME_REGEX.test(username)) {
    throw new Error("Username must be 3-30 characters (letters, numbers, spaces, _ or -).");
  }
  if (typeof details?.password !== "string" || details.password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }
  let credential;
  try {
    credential = await createUserWithEmailAndPassword(auth, email, details.password);
  } catch (error) {
    throw new Error(formatAuthError(error));
  }

  await updateAuthProfile(credential.user, { displayName: username });
  await setDoc(doc(db, "users", credential.user.uid), {
    username,
    email,
    role: "customer",
    name: username,
    mobile: "",
    gender: "",
    address: "",
    created_at: serverTimestamp(),
  });

  await signOut(auth);
  return { message: "Account created successfully" };
}

export async function getCurrentUser() {
  const firebaseUser = await waitForAuthUser();
  if (!firebaseUser) {
    throw new Error("Not authenticated");
  }

  const userSnap = await getDoc(doc(db, "users", firebaseUser.uid));
  const profile = userSnap.exists() ? userSnap.data() : {};

  return {
    id: firebaseUser.uid,
    username: profile.username || firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "",
    email: firebaseUser.email || "",
    role: profile.role || "customer",
    name: profile.name || profile.username || firebaseUser.displayName || "",
    mobile: profile.mobile || "",
    gender: profile.gender || "",
    address: profile.address || "",
  };
}

export async function forgotPassword(email) {
  await sendPasswordResetEmail(auth, email.trim());
  return { message: "Password reset link sent to your email." };
}

export async function logoutUser() {
  await signOut(auth);
}

export async function ensureDemoCustomer() {
  const demoEmail = "demo.customer@mestore.demo";
  const demoPass = "Demo@1234";
  try {
    return await loginUser(demoEmail, demoPass);
  } catch {
    const cred = await createUserWithEmailAndPassword(auth, demoEmail, demoPass);
    await updateAuthProfile(cred.user, { displayName: "Demo Customer" });
    await setDoc(doc(db, "users", cred.user.uid), {
      username: "Demo Customer",
      email: demoEmail,
      role: "customer",
      name: "Demo Customer",
      mobile: "",
      gender: "",
      address: "",
      created_at: serverTimestamp(),
    });
    return await loginUser(demoEmail, demoPass);
  }
}

export async function resetPassword() {
  throw new Error("Please use the password reset link sent to your email.");
}
