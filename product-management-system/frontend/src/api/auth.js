// ==========================================
// 1. BACKEND API URL
// ==========================================

const API_URL = "http://127.0.0.1:8000/api";

// ==========================================
// 2. COMMON API REQUEST FUNCTION
// ==========================================

export async function apiRequest(

    endpoint,

    { method = "GET", body, token, signal } = {}

) {

    // 2.1 Request headers

    const headers = {};

    if (body !== undefined && !(body instanceof FormData)) {

        headers["Content-Type"] = "application/json";
    }

    // 2.2 JWT token attach chestundi

    if (token) {

        headers.Authorization = `Bearer ${token}`;
    }

    // 2.3 API request send chestundi

    const response = await fetch(

        `${API_URL}${endpoint}`,

        {
            method,

            headers,

            signal,

            body: body instanceof FormData
                ? body
                : body !== undefined
                    ? JSON.stringify(body)
                    : undefined
        }

    );

    // 2.4 Response data retrieve chestundi

    const data = await response.json().catch(() => null);

    // 2.5 Error handling

    if (!response.ok) {

        const message = Array.isArray(data?.detail)

            ? data.detail.map(item => item.msg).join(", ")

            : data?.detail || "API request failed";

        throw new Error(message);
    }

    return data;
}

// ==========================================
// 3. LOGIN API
// ==========================================

export async function loginUser(username, password) {

    return apiRequest("/auth/login", {

        method: "POST",

        body: {
            username,
            password
        }

    });
}

// ==========================================
// 4. REGISTRATION API
// ==========================================

export async function registerUser(details) {

    return apiRequest("/auth/register", {

        method: "POST",

        body: details

    });
}

// ==========================================
// 5. GET CURRENT USER API
// ==========================================

export async function getCurrentUser(token) {

    return apiRequest("/auth/me", {

        token

    });
}

// ==========================================
// END OF AUTHENTICATION API
// ==========================================

// ==========================================
// FORGOT PASSWORD API
// ==========================================

export async function forgotPassword(email) {

    return await apiRequest("/auth/forgot-password", {

        method: "POST",

        body: {

            email: email

        }

    });
}


// ==========================================
// RESET PASSWORD API
// ==========================================

export async function resetPassword(token, newPassword) {

    return await apiRequest("/auth/reset-password", {

        method: "POST",

        body: {

            token: token,

            new_password: newPassword

        }

    });
}


// ==========================================
// END OF PASSWORD RECOVERY APIs
// ==========================================