/*
==========================================
           NAVBAR - CODE INDEX
==========================================

1. CSS import
2. Navbar component and props
3. Navbar UI
   3.1 Brand name
   3.2 Home button
   3.3 Cart button
   3.4 Profile button
   3.5 Logout button
4. Export component

==========================================
*/


// ==========================================
// 1. CSS IMPORT
// ==========================================

import "./Navbar.css";
import { STORE_BRAND_PRIMARY, STORE_BRAND_SECONDARY } from "../config/store";


// ==========================================
// 2. NAVBAR COMPONENT AND PROPS
// ==========================================

function Navbar({
    username,
    cartCount = 0,
    onNavigate,
    onLogout
}) {


    // ==========================================
    // 3. NAVBAR UI
    // ==========================================

    return (

        <nav className="navbar-container">

            {/* 3.1 Brand name */}

            <button
                className="navbar-brand"
                onClick={() => onNavigate("dashboard")}
            >
                {STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span>
            </button>


            {/* Navigation buttons */}

            <div className="navbar-links">

                {/* 3.2 Home button */}

                <button
                    onClick={() => onNavigate("dashboard")}
                >
                    Home
                </button>


                {/* 3.3 Cart button */}

                <button
                    className="navbar-cart"
                    onClick={() => onNavigate("cart")}
                >
                    Cart

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </button>


               {/* 3.4 Profile button */}

<button
    className="navbar-profile"
    onClick={() => onNavigate("profile")}
>
    <span aria-hidden="true">👤</span>
    Profile
</button>


                {/* 3.5 Logout button */}

                <button
                    className="navbar-logout"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}


// ==========================================
// 4. EXPORT COMPONENT
// ==========================================

export default Navbar;