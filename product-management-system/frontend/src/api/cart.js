import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { waitForAuthUser } from "./auth";

async function requireUid() {
  const user = await waitForAuthUser();
  if (!user) throw new Error("Please log in to manage your cart.");
  return user.uid;
}

export async function fetchCart() {
  const uid = await requireUid();
  const cartSnap = await getDocs(collection(db, "users", uid, "cart"));
  const items = await Promise.all(
    cartSnap.docs.map(async (cartDoc) => {
      const cartData = cartDoc.data();
      const productId = String(cartData.product_id || cartDoc.id);
      const productSnap = await getDoc(doc(db, "products", productId));
      const product = productSnap.exists() ? productSnap.data() : {};
      return {
        product_id: productId,
        id: productId,
        quantity: Number(cartData.quantity || 1),
        name: product.name || "Product",
        price: Number(product.price || 0),
        image: product.image || null,
        stock: Number(product.stock ?? 0),
      };
    })
  );
  return items;
}

export async function addCartItem(productId) {
  const uid = await requireUid();
  const id = String(productId);
  const cartRef = doc(db, "users", uid, "cart", id);
  const existing = await getDoc(cartRef);

  if (existing.exists()) {
    const nextQty = Number(existing.data().quantity || 1) + 1;
    await updateDoc(cartRef, { quantity: nextQty });
  } else {
    await setDoc(cartRef, { product_id: id, quantity: 1 });
  }

  return await fetchCart();
}

export async function updateCartItem(productId, quantity) {
  const uid = await requireUid();
  const id = String(productId);
  await updateDoc(doc(db, "users", uid, "cart", id), {
    quantity: Number(quantity),
  });
  return await fetchCart();
}

export async function removeCartItem(productId) {
  const uid = await requireUid();
  const id = String(productId);
  await deleteDoc(doc(db, "users", uid, "cart", id));
  return await fetchCart();
}
