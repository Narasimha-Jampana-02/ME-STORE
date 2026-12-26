// ==========================================
// 1. API IMPORT
// ==========================================

import { apiRequest } from "./auth";


// ==========================================
// 2. FETCH CUSTOMER CART
// ==========================================

export async function fetchCart(token, signal) {

    return await apiRequest("/cart", {

        method: "GET",
        token,
        signal

    });
}


// ==========================================
// 3. ADD PRODUCT TO CART
// ==========================================

export async function addCartItem(productId, token) {

    return await apiRequest("/cart", {

        method: "POST",

        body: {
            product_id: productId,
            quantity: 1
        },

        token

    });
}


// ==========================================
// 4. UPDATE CART QUANTITY
// ==========================================

export async function updateCartItem(
    productId,
    quantity,
    token
) {

    return await apiRequest(`/cart/${productId}`, {

        method: "PATCH",

        body: {
            quantity
        },

        token

    });
}


// ==========================================
// 5. REMOVE PRODUCT FROM CART
// ==========================================

export async function removeCartItem(productId, token) {

    return await apiRequest(`/cart/${productId}`, {

        method: "DELETE",

        token

    });
}


// ==========================================
// END OF CART API
// ==========================================