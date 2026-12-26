// ==========================================
// 1. API IMPORT
// ==========================================

import { apiRequest } from "./auth";


// ==========================================
// 2. GET CUSTOMER PROFILE
// ==========================================

export async function fetchProfile(token) {

    return await apiRequest("/profile", {

        method: "GET",

        token: token

    });
}


// ==========================================
// 3. UPDATE CUSTOMER PROFILE
// ==========================================

export async function updateProfile(details, token) {

    return await apiRequest("/profile", {

        method: "PATCH",

        body: {

            name: details.name,
            mobile: details.mobile,
            gender: details.gender,
            address: details.address

        },

        token: token

    });
}


// ==========================================
// END OF PROFILE API
// ==========================================