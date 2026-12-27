import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { waitForAuthUser } from "./auth";

async function requireUid() {
  const user = await waitForAuthUser();
  if (!user) throw new Error("Please log in to view your profile.");
  return user.uid;
}

export async function fetchProfile() {
  const uid = await requireUid();
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : {};
}

export async function updateProfile(details) {
  const uid = await requireUid();
  const updates = {
    name: details.name || "",
    mobile: details.mobile || "",
    gender: details.gender || "",
    address: details.address || "",
    updated_at: serverTimestamp(),
  };
  await updateDoc(doc(db, "users", uid), updates);
  return updates;
}
