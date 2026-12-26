// ==========================================
// 1. CSS IMPORT
// ==========================================

import "./Footer.css";
import {
    STORE_BRAND_PRIMARY,
    STORE_BRAND_SECONDARY,
    STORE_NAME,
} from "../config/store";


// ==========================================
// 2. FOOTER COMPONENT
// ==========================================

function Footer({ onNavigate }) {

    return (

        <footer className="store-footer">

            <div className="footer-content">

                {/* 2.1 Store information */}

                <div className="footer-brand">

                    <h2>{STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span></h2>

                    <p>
                        Discover products that fit your lifestyle.
                    </p>

                </div>


                {/* 2.2 Navigation links */}

                <div className="footer-links">

                    <h3>Quick Links</h3>

                    {/* Dashboard open chestundi */}

                    <button
                        onClick={() => onNavigate("dashboard")}
                    >
                        Home
                    </button>


                    {/* Cart page open chestundi */}

                    <button
                        onClick={() => onNavigate("cart")}
                    >
                        Shopping Cart
                    </button>


                    {/* Profile page open chestundi */}

                    <button
                        onClick={() => onNavigate("profile")}
                    >
                        My Profile
                    </button>

                </div>

            </div>


            {/* 2.3 Copyright information */}

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} {STORE_NAME}.
                    All rights reserved.
                </p>

            </div>

        </footer>

    );
}


// ==========================================
// 3. EXPORT COMPONENT
// ==========================================

export default Footer;