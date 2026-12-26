// ==========================================
// 1. API IMPORT
// ==========================================

import { apiRequest } from "./auth";


// ==========================================
// 2. PLACE ORDER API
// ==========================================

export async function createOrder(deliveryDetails, token) {

    return await apiRequest("/orders", {

        method: "POST",

        body: deliveryDetails,

        token

    });
}


// ==========================================
// 3. FETCH CUSTOMER ORDERS
// ==========================================

export async function fetchOrders(token, signal) {

    return await apiRequest("/orders", {

        method: "GET",

        token,

        signal

    });
}

// ==========================================
// 4. CONVERT BACKEND ORDER TO FRONTEND FORMAT
// ==========================================

export function formatOrder(order) {

    return {

        ...order,


        // 4.1 Order ID string ga convert chestundi

        id: String(order.id),


        // 4.2 Ordered products format chestundi

        products: (order.items || []).map(item => ({

            ...item,

            id: item.product_id,

            name: item.product_name,

            price: Number(item.price)

        })),


        // 4.3 Delivery details format chestundi

        delivery: {

            name: order.delivery_name,

            fullName: order.delivery_name,

            mobile: order.mobile,

            address: order.address,

            city: order.city,

            postalCode: order.postal_code,

            pincode: order.postal_code

        },


        // 4.4 Total amount number ga convert chestundi

        total: Number(order.total),


        // 4.5 Payment method

        paymentMethod: order.payment_method,


        // 4.6 Order date

        date: order.created_at

    };
}


// ==========================================
// END OF ORDER APIs
// ==========================================