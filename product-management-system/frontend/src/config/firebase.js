import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCGHA1MzBOAEnf5xrD3XF0c5bQc_uPxE10",
  authDomain: "me-store-12.firebaseapp.com",
  projectId: "me-store-12",
  storageBucket: "me-store-12.firebasestorage.app",
  messagingSenderId: "1064321334900",
  appId: "1:1064321334900:web:359308683f8ec309ef1b21",
  measurementId: "G-PCD9CKP89L",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
