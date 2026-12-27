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

export async function loginUser(emailInput, password) {
  const email = emailInput.trim();
  if (!email.includes("@")) {
    throw new Error("Please enter your registered email address.");
  }

  const credential = await signInWithEmailAndPassword(auth, email, password);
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
  const email = details.email.trim();
  const username = details.username.trim();
  const credential = await createUserWithEmailAndPassword(auth, email, details.password);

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

export async function resetPassword() {
  throw new Error("Please use the password reset link sent to your email.");
}
