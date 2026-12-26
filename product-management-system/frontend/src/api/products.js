// ==========================================
// 1. REQUIRED IMPORTS
// ==========================================

// Common API request function import chestundi

import { apiRequest } from "./auth";


// ==========================================
// 2. BACKEND API URL
// ==========================================

const API_URL = "http://127.0.0.1:8000/api";


// ==========================================
// 3. FETCH ALL PRODUCTS
// ==========================================

export async function fetchProducts(signal) {

    // 3.1 Backend API call chestundi

    const response = await fetch(
        `${API_URL}/products`,
        { signal }
    );


    // 3.2 Response validate chestundi

    if (!response.ok) {

        throw new Error("Unable to fetch products");

    }


    // 3.3 JSON data retrieve chestundi

    const products = await response.json();


    // 3.4 Products array validate chestundi

    if (!Array.isArray(products)) {

        throw new Error("Invalid product data");

    }


    // 3.5 Products return chestundi

    return products;
}


// ==========================================
// END OF BLOCK 3
// NEXT: BLOCK 4 - IMAGE UPLOAD
// ==========================================


// ==========================================
// 4. UPLOAD PRODUCT IMAGE
// ==========================================

export async function uploadProductImage(image, token) {

    // 4.1 Image lekapothe null return chestundi

    if (!image) {

        return null;

    }


    // 4.2 Existing image URL return chestundi

    if (
        typeof image === "string" &&
        !image.startsWith("data:")
    ) {

        return image;

    }


    // 4.3 Image file prepare chestundi

    let imageFile = image;


    // 4.4 Base64 image ni Blob ga convert chestundi

    if (typeof image === "string") {

        const response = await fetch(image);

        imageFile = await response.blob();

    }


    // 4.5 FormData create chestundi

    const formData = new FormData();

    formData.append("file", imageFile, "product-image");


    // 4.6 Backend ki image upload chestundi

    const data = await apiRequest("/upload-image", {

        method: "POST",

        body: formData,

        token: token

    });


    // 4.7 Uploaded image URL return chestundi

    return data.image;
}


// ==========================================
// END OF BLOCK 4
// NEXT: BLOCK 5 - PREPARE PRODUCT DATA
// ==========================================


// ==========================================
// 5. PREPARE PRODUCT DATA
// ==========================================

async function prepareProductData(productData, token) {

    // 5.1 Product image prepare chestundi

    const imageUrl = await uploadProductImage(

        productData.image,

        token

    );


    // 5.2 Backend ki required fields prepare chestundi

    return {

        name: productData.name,

        description: productData.description,

        category: productData.category,

        price: Number(productData.price),

        stock: Number(productData.stock),

        image: imageUrl,

        rating: productData.rating ?? null

    };
}


// ==========================================
// END OF BLOCK 5
// NEXT: BLOCK 6 - CREATE PRODUCT
// ==========================================


// ==========================================
// 6. CREATE PRODUCT API
// ==========================================

export async function createProduct(productData, token) {

    // 6.1 Product details prepare chestundi

    const data = await prepareProductData(
        productData,
        token
    );


    // 6.2 Database lo new product create chestundi

    return await apiRequest("/products", {

        method: "POST",

        body: data,

        token: token

    });
}


// ==========================================
// END OF BLOCK 6
// NEXT: BLOCK 7 - UPDATE PRODUCT
// ==========================================


// ==========================================
// 7. UPDATE PRODUCT API
// ==========================================

export async function updateProductAPI(
    id,
    productData,
    token
) {

    // 7.1 Updated product details prepare chestundi

    const data = await prepareProductData(
        productData,
        token
    );


    // 7.2 Product ID use chesi update chestundi

    return await apiRequest(`/products/${id}`, {

        method: "PUT",

        body: data,

        token: token

    });
}


// ==========================================
// END OF BLOCK 7
// NEXT: BLOCK 8 - DELETE PRODUCT
// ==========================================


// ==========================================
// 8. DELETE PRODUCT API
// ==========================================

export async function deleteProductAPI(id, token) {

    // 8.1 Database nundi product remove chestundi

    return await apiRequest(`/products/${id}`, {

        method: "DELETE",

        token: token

    });
}


// ==========================================
// END OF PRODUCT API FUNCTIONS
// NEXT: APP.JSX INTEGRATION
// ==========================================