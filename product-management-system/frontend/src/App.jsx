// ==========================================
// 1. REACT IMPORTS
// ==========================================

import { useState, useEffect,useRef } from "react";

// ==========================================
// 2. COMPONENT IMPORTS
// ==========================================

// 2.1 Authentication
import Login from "./mandatory/Login";

// 2.2 Customer Dashboard
import Dashboard from "./components/Dashboard";

// 2.3 Admin Management
import Admin from "./mandatory/Admin";

// 2.4 Customer Profile
import Profile from "./mandatory/Profile";

// 2.5 Navigation Bar
import Navbar from "./components/Navbar";

// 2.6 Shopping Cart
import Cart from "./components/Cart";

// 2.7 Product Details
import ProductDetails from "./components/ProductDetails";

// 2.8 Delivery and Checkout
import Delivery from "./components/Delivery";

//2.10 Footer
import Footer from "./components/Footer";

import Register from "./mandatory/Register";

// Password recovery components

import ForgotPassword from "./mandatory/ForgotPassword";
import ResetPassword from "./mandatory/ResetPassword";


// ==========================================
// END OF BLOCK 2
// NEXT: BLOCK 3 - API AND CSS IMPORTS
// ==========================================
// ==========================================
// 3. API AND CSS IMPORTS
// ==========================================

// 3.1 Product API functions

import {
    fetchProducts,
    createProduct,
    updateProductAPI,
    deleteProductAPI,
    seedSampleProducts
} from "./api/products";


// 3.2 Authentication API

import { loginUser, logoutUser } from "./api/auth";


// 3.3 Customer profile API

import { updateProfile } from "./api/profile";


// 3.4 Shopping cart APIs

import {
    fetchCart,
    addCartItem,
    updateCartItem,
    removeCartItem
} from "./api/cart";


// 3.5 Application CSS

import "./App.css";
// 3.6 Order APIs

import {
    createOrder,
    fetchOrders,
    formatOrder
} from "./api/orders";


// ==========================================
// END OF BLOCK 3
// NEXT: BLOCK 4 - MAIN APP COMPONENT
// ==========================================


// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================

function App() {

    // 4.1 Logged in user details
    const [user, setUser] = useState(null);

    // 4.2 Shared products data
    const [products, setProducts] = useState([]);

    // 4.3 Loading state
    const [loading, setLoading] = useState(true);

    // 4.4 Error state
    const [error, setError] = useState("");

    // 4.5 API retry state
    const [retry, setRetry] = useState(0);

    // 4.6 Current page store chestundi
    const [currentPage, setCurrentPage] = useState("dashboard");

    // 4.7 Customer profile data store chestundi
    const [customerProfile, setCustomerProfile] = useState(null);

    // 4.8 Cart products store chestundi
    const [cart, setCart] = useState([]);

    // 4.9 Selected product ID store chestundi
    const [selectedProductId, setSelectedProductId] = useState(null);

    // 4.10 Customer orders store chestundi
    const [orders, setOrders] = useState([]);

    // 4.11 JWT token store chestundi
    const [token, setToken] = useState(null);

    // 4.12 Registration page status
    const [showRegister, setShowRegister] = useState(false);

       // ==========================================
    // 4.13 CART REQUEST STATUS
    // ==========================================

    const cartSession = useRef(null);


    // ==========================================
    // 4.14 FORGOT PASSWORD PAGE STATUS
    // ==========================================

    const [showForgotPassword, setShowForgotPassword] =
        useState(false);


    // ==========================================
    // 4.15 PASSWORD RESET TOKEN
    // ==========================================

    const [resetToken, setResetToken] = useState(() => {

        // Email reset link nundi token retrieve chestundi

        const params = new URLSearchParams(
            window.location.hash.slice(1)
        );

        return params.get("reset-token");

    });


// ==========================================
// END OF BLOCK 4
// NEXT: BLOCK 5 - FETCH PRODUCTS FROM API
// ==========================================
    

    // ==========================================
    // 5. FETCH PRODUCTS FROM API
    // ==========================================

    useEffect(() => {

        // Request cancel cheyadaniki controller
        const controller = new AbortController();

        async function loadProducts() {

            setLoading(true);
            setError("");

            try {

                // 5.1 API function call
                const data = await fetchProducts(
                    controller.signal
                );

                // 5.2 Data state lo store chestundi
                if (!controller.signal.aborted) {
                    setProducts(data);
                }

            } catch (err) {

                // 5.3 API error handling
                if (!controller.signal.aborted) {
                    setError(err.message);
                }

            } finally {

                // 5.4 Loading complete
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProducts();

        // Unwanted request cancel chestundi
        return () => controller.abort();

    }, [retry]);
    // ==========================================
// END OF BLOCK 5
// NEXT: BLOCK 5.5 - LOAD CUSTOMER CART
// ==========================================


// ==========================================
// 5.5 LOAD CUSTOMER CART AFTER LOGIN
// ==========================================

useEffect(() => {

    // Customer login check

    if (!token || user?.role !== "customer") {

        setCart([]);

        return;
    }


    // Cart session create chestundi

    const controller = new AbortController();

    const session = { busy: true };

    cartSession.current = session;


    // Database nundi cart retrieve chestundi

    async function loadCart() {

        try {

            const data = await fetchCart(

                token,

                controller.signal

            );

            if (!controller.signal.aborted) {

                setCart(data);

            }

        } catch (error) {

            if (!controller.signal.aborted) {

                window.alert(error.message);

            }

        } finally {

            session.busy = false;

        }
    }

    loadCart();


    // Old session cleanup chestundi

    return () => {

        controller.abort();

        cartSession.current = null;

    };

}, [token, user?.role]);


// ==========================================
// END OF BLOCK 5.5
// ==========================================

// ==========================================
// 5.6 LOAD CUSTOMER ORDER HISTORY
// ==========================================

useEffect(() => {

    // Customer login check

    if (!token || user?.role !== "customer") {

        setOrders([]);

        return;
    }

    const controller = new AbortController();


    async function loadOrders() {

        try {

            // Database nundi orders retrieve chestundi

            const data = await fetchOrders(

                token,

                controller.signal

            );


            // Order history state lo store chestundi

            if (!controller.signal.aborted) {

                setOrders(data.map(formatOrder));

            }

        } catch (error) {

            if (!controller.signal.aborted) {

                window.alert(error.message);

            }

        }
    }

    loadOrders();

    return () => controller.abort();

}, [token, user?.role]);


// ==========================================
// END OF BLOCK 5.6
// NEXT: BLOCK 6 - LOGIN AUTHENTICATION
// ==========================================
// ==========================================
// 5.7 HANDLE PASSWORD RESET LINK
// ==========================================

useEffect(() => {

    function readResetToken() {

        // Browser URL nundi token retrieve chestundi

        const params = new URLSearchParams(

            window.location.hash.slice(1)

        );

        const token = params.get("reset-token");


        if (token) {

            // Reset token state lo store chestundi

            setResetToken(token);


            // Address bar nundi token remove chestundi

            window.history.replaceState(

                null,

                "",

                window.location.pathname +
                window.location.search

            );
        }
    }


    // Reset link check chestundi

    readResetToken();


    // URL hash changes detect chestundi

    window.addEventListener(

        "hashchange",

        readResetToken

    );


    // Event listener cleanup chestundi

    return () => {

        window.removeEventListener(

            "hashchange",

            readResetToken

        );

    };

}, []);


// ==========================================
// END OF BLOCK 5.7
// NEXT: BLOCK 6 - REAL LOGIN AUTHENTICATION
// ==========================================

// ==========================================
// 6. REAL LOGIN AUTHENTICATION
// ==========================================

async function handleLogin(username, password, isAdmin) {

    try {

        // 6.1 Backend login API call

        const data = await loginUser(

            username,

            password

        );

        // 6.2 Admin login mode validation

        if (isAdmin && data.user.role !== "admin") {

            return "Admin access required.";
        }

        // 6.3 Customer login mode validation

        if (!isAdmin && data.user.role === "admin") {

            return "Please use Admin Login.";
        }

        // 6.4 Access token store chestundi

        setToken(data.access_token);

        // 6.5 Customer profile store chestundi

        setCustomerProfile({

            name: data.user.name || data.user.username,

            email: data.user.email || "",

            mobile: data.user.mobile || "",

            gender: data.user.gender || "",

            address: data.user.address || ""

        });

        // 6.6 User details store chestundi

        setUser(data.user);

        // 6.7 Default page open chestundi

        setCurrentPage("dashboard");

        // Login success

        return null;

    } catch (error) {

        // 6.8 Backend error display chestundi

        return error.message;

    }
}

// ==========================================
// END OF BLOCK 6
// NEXT: BLOCK 7 - LOGOUT FUNCTION
// ==========================================

// ==========================================
// 7. LOGOUT FUNCTION
// ==========================================

function handleLogout() {

    logoutUser().catch(() => {});

    // 7.1 Reset current page

    setCurrentPage("dashboard");

    // 7.2 Clear profile

    setCustomerProfile(null);

    // 7.3 Clear local cart state

    setCart([]);

    // 7.4 Clear selected product

    setSelectedProductId(null);

    // 7.5 Clear local orders state

    setOrders([]);

    // 7.6 Clear JWT token

    setToken(null);

    // 7.7 Clear user details

    setUser(null);
}

// ==========================================
// END OF BLOCK 7
// NEXT: BLOCK 8 - CREATE PRODUCT
// ==========================================


// ==========================================
// 8. CREATE PRODUCT
// ==========================================

async function addProduct(productData) {

    // 8.1 Backend API call chestundi

    const newProduct = await createProduct(

        productData,

        token

    );


    // 8.2 Database lo saved product state ki add chestundi

    setProducts(prev => [

        ...prev,

        newProduct

    ]);


    // 8.3 Created product return chestundi

    return newProduct;
}


// ==========================================
// END OF BLOCK 8
// NEXT: BLOCK 9 - UPDATE PRODUCT
// ==========================================

// ==========================================
// 9. UPDATE PRODUCT
// ==========================================

async function updateProduct(id, productData) {

    // 9.1 Existing product search chestundi

    const existingProduct = products.find(

        item => item.id === id

    );


    // 9.2 Product exists check chestundi

    if (!existingProduct) {

        throw new Error("Product not found");

    }


    // 9.3 Old and new details merge chestundi

    const updatedData = {

        ...existingProduct,

        ...productData

    };


    // 9.4 Database lo product update chestundi

    const updatedProduct = await updateProductAPI(

        id,

        updatedData,

        token

    );


    // 9.5 React state lo updated product replace chestundi

    setProducts(prev =>

        prev.map(product =>

            product.id === id

                ? updatedProduct

                : product

        )

    );


    // 9.6 Updated product return chestundi

    return updatedProduct;
}


// ==========================================
// END OF BLOCK 9
// NEXT: BLOCK 10 - DELETE PRODUCT
// ==========================================

// ==========================================
// 10. DELETE PRODUCT
// ==========================================

async function deleteProduct(id) {

    // 10.1 Database nundi product delete chestundi

    await deleteProductAPI(

        id,

        token

    );


    // 10.2 React state nundi product remove chestundi

    setProducts(prev =>

        prev.filter(product =>

            product.id !== id

        )

    );
}


// ==========================================
// END OF BLOCK 10
// NEXT: BLOCK 10.1 - ADD TO CART
// ==========================================

// ==========================================
// 10.1 COMMON CART API FUNCTION
// ==========================================

async function runCartAction(action) {

    const session = cartSession.current;

    // Duplicate request prevent chestundi

    if (!session || session.busy) return;

    session.busy = true;

    try {

        // Backend API call chestundi

        await action();


        // Database nundi latest cart retrieve chestundi

        const updatedCart = await fetchCart(token);


        // React state update chestundi

        if (cartSession.current === session) {

            setCart(updatedCart);

        }

    } catch (error) {

        // Backend error display chestundi

        if (cartSession.current === session) {

            window.alert(error.message);

        }

    } finally {

        session.busy = false;

    }
}


// ==========================================
// 10.1.1 ADD TO CART
// ==========================================

async function addToCart(product) {

    // Stock check chestundi

    if (product.stock <= 0) return;


    // Database cart lo product add chestundi

    await runCartAction(() =>

        addCartItem(product.id, token)

    );
}


// ==========================================
// 10.2 INCREASE QUANTITY
// ==========================================

async function increaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (!item || item.quantity >= item.stock) return;


    // Database lo quantity increase chestundi

    await runCartAction(() =>

        updateCartItem(

            id,

            item.quantity + 1,

            token

        )

    );
}


// ==========================================
// 10.3 DECREASE QUANTITY
// ==========================================

async function decreaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (!item || item.quantity <= 1) return;


    // Database lo quantity decrease chestundi

    await runCartAction(() =>

        updateCartItem(

            id,

            item.quantity - 1,

            token

        )

    );
}


// ==========================================
// 10.4 REMOVE FROM CART
// ==========================================

async function removeFromCart(id) {

    // Database cart nundi product remove chestundi

    await runCartAction(() =>

        removeCartItem(id, token)

    );
}


// ==========================================
// END OF BLOCK 10.4
// NEXT: BLOCK 10.5 - TOTAL CART COUNT
// ==========================================

// ==========================================
// 10.5 TOTAL CART COUNT
// ==========================================

const cartCount = cart.reduce(

    (total, item) => total + item.quantity,

    0

);

// ==========================================
// 10.6 OPEN PRODUCT DETAILS
// ==========================================

function openProductDetails(product) {

    // Selected product ID store chestundi

    setSelectedProductId(product.id);

    // Details page open chestundi

    setCurrentPage("product-details");
}

// ==========================================
// 10.7 ADD TO CART AND OPEN CART
// ==========================================

function addAndOpenCart(product) {

    // Stock check chestundi
    if (product.stock <= 0) return;

    // Existing cart quantity check
    const existing = cart.find(
        item => item.id === product.id
    );

    // Stock limit reach ayithe cart open chestundi
    if (existing && existing.quantity >= product.stock) {

        setCurrentPage("cart");

        return;
    }

    // Product cart loki add chestundi
    addToCart(product);

    // Immediately cart page open chestundi
    setCurrentPage("cart");
}

// ==========================================
// 10.8 PLACE ORDER FUNCTION
// ==========================================

async function placeOrder(deliveryDetails) {

    // 10.8.1 Empty cart validation

    if (cart.length === 0) {

        return {
            error: "Your cart is empty."
        };
    }


    // 10.8.2 Duplicate order prevent chestundi

    const session = cartSession.current;

    if (!session || session.busy) {

        return {
            error: "Please wait for the current request."
        };
    }

    session.busy = true;


   try {

    // ==========================================
    // 10.8.3 PREPARE BACKEND ORDER DATA
    // ==========================================

    const orderData = {

        // Customer name

        delivery_name: deliveryDetails.name.trim(),


        // Mobile number

        mobile: deliveryDetails.mobile,


        // Address and state combine chestundi

        address: [

            deliveryDetails.address,

            deliveryDetails.state

        ].filter(Boolean).join(", "),


        // Delivery city

        city: deliveryDetails.city.trim(),


        // PIN code backend format loki convert

        postal_code: deliveryDetails.pincode,


        // Payment method

        payment_method: deliveryDetails.paymentMethod

    };

        // 10.8.4 Database lo order create chestundi

        const savedOrder = await createOrder(

            orderData,

            token

        );


        // 10.8.5 Frontend order format convert chestundi

        const newOrder = formatOrder(savedOrder);


        // Old customer session check

        if (cartSession.current !== session) {

            return { order: newOrder };

        }


        // 10.8.6 Order history update chestundi

        setOrders(prev => [

            newOrder,

            ...prev.filter(item => item.id !== newOrder.id)

        ]);


        // 10.8.7 Customer cart clear chestundi

        setCart([]);


        // 10.8.8 Product stock retrieve chestundi

        try {

            const latestProducts = await fetchProducts();

            if (cartSession.current === session) {

                setProducts(latestProducts);

            }

        } catch {

            // Order saved ayindi, stock refresh matrame failed

            console.warn("Unable to refresh product stock.");

        }


        // 10.8.9 Confirmed order return chestundi

        return {

            order: newOrder

        };

    } catch (error) {

        // 10.8.10 Backend error return chestundi

        return {

            error: error.message || "Unable to place order."

        };

    } finally {

        session.busy = false;

    }
}


// ==========================================
// END OF BLOCK 10.8
// NEXT: BLOCK 10.9 - UPDATE CUSTOMER PROFILE
// ==========================================

// ==========================================
// 10.9 UPDATE CUSTOMER PROFILE
// ==========================================

async function saveCustomerProfile(details) {

    // Database lo customer details update chestundi

    const updatedProfile = await updateProfile(

        details,

        token

    );


    // React state lo updated details store chestundi

    setCustomerProfile(updatedProfile);

    setUser(prev => ({

        ...prev,

        ...updatedProfile

    }));


    return updatedProfile;
}


// ==========================================
// END OF BLOCK 10.9
// NEXT: BLOCK 11 - LOGIN PAGE
// ==========================================

// ==========================================
// END OF BLOCK 10.8
// NEXT: BLOCK 11 - DISPLAY LOGIN PAGE
// ==========================================

// ==========================================
// END OF CART FUNCTIONS
// NEXT: BLOCK 11 - DISPLAY LOGIN PAGE
// ==========================================

// ==========================================
// 11. AUTHENTICATION PAGES
// ==========================================

// 11.1 Reset password page display chestundi

if (resetToken) {

    return (

        <ResetPassword

            token={resetToken}

            onBack={() => {

                setResetToken(null);

                setShowForgotPassword(false);

                setShowRegister(false);

                handleLogout();

            }}

        />

    );
}


// 11.2 User login check

if (!user) {


    // 11.3 Forgot password page

    if (showForgotPassword) {

        return (

            <ForgotPassword

                onBack={() =>
                    setShowForgotPassword(false)
                }

            />

        );
    }


    // 11.4 Registration page

    if (showRegister) {

        return (

            <Register

                onBack={() =>
                    setShowRegister(false)
                }

            />

        );
    }


    // 11.5 Login page

    return (

        <Login

            onLogin={handleLogin}

            onRegister={() =>
                setShowRegister(true)
            }

            onForgotPassword={() =>
                setShowForgotPassword(true)
            }

        />

    );
}


// ==========================================
// END OF BLOCK 11
// NEXT: BLOCK 12 - LOADING PAGE
// ==========================================

    // ==========================================
    // 12. DISPLAY LOADING MESSAGE
    // ==========================================

    if (loading) {

        return (

            <div className="app-status-page">

                <div className="app-loader"></div>

                <h2>Loading products...</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>
        );
    }


    // ==========================================
    // 13. DISPLAY ERROR MESSAGE
    // ==========================================

    if (error) {

        return (

            <div className="app-status-page">

                <h2>Unable to load products</h2>

                <p>{error}</p>

                <button
                    onClick={() =>
                        setRetry(prev => prev + 1)
                    }
                >
                    Try Again
                </button>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>
        );
    }


    // ==========================================
    // 14. DISPLAY ADMIN PAGE
    // ==========================================

    if (user.role === "admin") {

        return (

            <Admin
                username={user.username}
                products={products}
                onAdd={addProduct}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
                onSeedProducts={async () => {
                    const result = await seedSampleProducts();
                    setProducts(result.products);
                    return result;
                }}
                onLogout={handleLogout}
            />

        );
    }


   // ==========================================
// 15. DISPLAY CUSTOMER PAGES
// ==========================================

return (

    <div>
{/* ==========================================
    15.1 COMMON NAVBAR
    ========================================== */}

<Navbar

    username={user.username}

    cartCount={cartCount}

    onNavigate={setCurrentPage}

    onLogout={handleLogout}

/>


       {/* 15.2 Dashboard page */}

{currentPage === "dashboard" && (

    <Dashboard
        username={user.username}
        products={products}
        cart={cart}
        onAddToCart={addToCart}
        onViewDetails={openProductDetails}
    />

)}


       {/* ==========================================
    15.3 CUSTOMER CART PAGE
    ========================================== */}

{currentPage === "cart" && (

    <Cart

        cart={cart}

        onIncrease={increaseQuantity}

        onDecrease={decreaseQuantity}

        onRemove={removeFromCart}

        onNavigate={setCurrentPage}

        onCheckout={() =>
            setCurrentPage("delivery")
        }

    />

)}
{/* ==========================================
    15.4 CUSTOMER PROFILE PAGE
    ========================================== */}

{currentPage === "profile" && (

    <Profile

        profile={customerProfile || {

            name: user.username.split("@")[0],

            email: user.username.includes("@")
                ? user.username
                : "",

            mobile: "",

            gender: "",

            address: ""

        }}
        orders={orders}

        onSave={saveCustomerProfile}

        onLogout={handleLogout}

    />

)}


{/* ==========================================
    15.5 DELIVERY AND CHECKOUT PAGE
    ========================================== */}

{currentPage === "delivery" && (

    <Delivery

        username={user.username}

        cart={cart}

        profile={customerProfile}

        onPlaceOrder={placeOrder}

        onNavigate={setCurrentPage}

    />

)}


{/* 15.6 Product Details page */}

{currentPage === "product-details" && (

    <ProductDetails

        product={products.find(
            item => item.id === selectedProductId
        )}

        cart={cart}

        onAddToCart={addToCart}

        onNavigate={setCurrentPage}

    />

)}



{/* ==========================================
    15.7 COMMON FOOTER
    ========================================== */}

<Footer onNavigate={setCurrentPage} />



{/* END OF BLOCK 15 */}

    </div>




);

}


// ==========================================
// 16. EXPORT APP COMPONENT
// ==========================================

export default App;