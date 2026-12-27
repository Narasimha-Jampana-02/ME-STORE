import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { waitForAuthUser } from "./auth";
import { fetchCart } from "./cart";

async function requireUid() {
  const user = await waitForAuthUser();
  if (!user) throw new Error("Please log in to continue.");
  return user.uid;
}

export async function createOrder(deliveryDetails) {
  const uid = await requireUid();
  const cartItems = await fetchCart();
  if (!cartItems.length) {
    throw new Error("Your cart is empty.");
  }

  const items = cartItems.map((item) => ({
    product_id: String(item.product_id),
    product_name: item.name,
    price: Number(item.price),
    quantity: Number(item.quantity),
  }));

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderPayload = {
    user_id: uid,
    items,
    total,
    delivery_name: deliveryDetails.delivery_name || deliveryDetails.name || deliveryDetails.fullName || "",
    mobile: deliveryDetails.mobile || "",
    address: deliveryDetails.address || "",
    city: deliveryDetails.city || "",
    postal_code: deliveryDetails.postal_code || deliveryDetails.postalCode || deliveryDetails.pincode || "",
    payment_method: deliveryDetails.payment_method || deliveryDetails.paymentMethod || "cod",
    status: "confirmed",
    created_at: new Date().toISOString(),
  };

  const orderRef = await addDoc(collection(db, "orders"), orderPayload);

  // Clear user's cart after order is placed
  const cartSnap = await getDocs(collection(db, "users", uid, "cart"));
  await Promise.all(
    cartSnap.docs.map((cartDoc) =>
      deleteDoc(doc(db, "users", uid, "cart", cartDoc.id))
    )
  );

  return { id: orderRef.id, ...orderPayload };
}

export async function fetchOrders() {
  const uid = await requireUid();
  const q = query(collection(db, "orders"), where("user_id", "==", uid));
  const snapshot = await getDocs(q);
  const orders = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));

  return orders.sort((a, b) =>
    String(b.created_at || "").localeCompare(String(a.created_at || ""))
  );
}

export function formatOrder(order) {
  return {
    ...order,
    id: String(order.id),
    products: (order.items || []).map((item) => ({
      ...item,
      id: item.product_id,
      name: item.product_name,
      price: Number(item.price),
    })),
    delivery: {
      name: order.delivery_name,
      fullName: order.delivery_name,
      mobile: order.mobile,
      address: order.address,
      city: order.city,
      postalCode: order.postal_code,
      pincode: order.postal_code,
    },
    total: Number(order.total),
    paymentMethod: order.payment_method,
    date: order.created_at,
  };
}
