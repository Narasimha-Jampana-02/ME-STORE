import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebase";

export async function fetchProducts() {
  const snapshot = await getDocs(collection(db, "products"));
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function uploadProductImage(image) {
  if (!image) return null;
  if (typeof image === "string") return image;

  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(image);
  });
}

async function prepareProductData(productData) {
  const imageUrl = await uploadProductImage(productData.image);
  return {
    name: productData.name,
    description: productData.description || "",
    category: productData.category,
    price: Number(productData.price),
    stock: Number(productData.stock),
    image: imageUrl,
    rating: productData.rating ?? null,
  };
}

export async function createProduct(productData) {
  const data = await prepareProductData(productData);
  const docRef = await addDoc(collection(db, "products"), {
    ...data,
    created_at: serverTimestamp(),
  });
  return { id: docRef.id, ...data };
}

export async function updateProductAPI(id, productData) {
  const data = await prepareProductData(productData);
  await updateDoc(doc(db, "products", String(id)), {
    ...data,
    updated_at: serverTimestamp(),
  });
  return { id: String(id), ...data };
}

export async function deleteProductAPI(id) {
  await deleteDoc(doc(db, "products", String(id)));
  return { message: "Product deleted" };
}
