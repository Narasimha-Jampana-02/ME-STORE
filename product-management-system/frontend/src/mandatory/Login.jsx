// ==========================================
// 1. IMPORTS
// ==========================================

import { useState } from "react";
import { ensureDemoCustomer } from "../api/auth";
import {
    STORE_BRAND_PRIMARY,
    STORE_BRAND_SECONDARY,
    STORE_NAME,
} from "../config/store";
import "./Login.css";

// ==========================================
// 2. LOGIN COMPONENT
// ==========================================

function Login({
    onLogin,
    onRegister,
    onForgotPassword
}) {

    // 2.1 Input values store chestundi

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");


    // 2.2 Password visibility

    const [showPassword, setShowPassword] = useState(false);


    // 2.3 Admin login mode

    const [isAdmin, setIsAdmin] = useState(false);


    // 2.4 Status message

    const [message, setMessage] = useState("");


    // 2.5 Login loading state

    const [isSubmitting, setIsSubmitting] = useState(false);


// ==========================================
// END OF BLOCK 2
// NEXT: BLOCK 3 - LOGIN FUNCTION
// ==========================================
// ==========================================
// 3. LOGIN FUNCTION
// ==========================================

async function handleLogin(event) {

    // 3.1 Page refresh prevent chestundi

    event.preventDefault();

    // 3.2 Duplicate request prevent chestundi

    if (isSubmitting) return;

    // 3.3 Input validation

    if (!username.trim() || !password) {

        setMessage("Please enter all required fields.");

        return;
    }

    // 3.4 Loading start

    setIsSubmitting(true);

    setMessage("");

    try {

        // 3.5 Backend authentication wait chestundi

        const error = await onLogin(

            username.trim(),

            password,

            isAdmin

        );

        // 3.6 Error display

        setMessage(error || "");

    } catch (error) {

        setMessage(error.message);

    } finally {

        // 3.7 Loading complete

        setIsSubmitting(false);

    }
}

// ==========================================
// END OF BLOCK 3
// NEXT: BLOCK 4 - SWITCH LOGIN MODE
// ==========================================

    // ==========================================
    // 4. SWITCH LOGIN MODE
    // ==========================================

    function switchLoginMode() {

        // Customer and admin mode change
        setIsAdmin(prev => !prev);

        // Old input values clear chestundi
        setUsername("");
        setPassword("");
        setMessage("");
        setShowPassword(false);
    }


    // ==========================================
    // 5. LOGIN UI
    // ==========================================

    return (

        <div className="login-container">

            {/* 5.1 Brand name */}

            <header className="login-brand">

                {STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span>

            </header>


            <main className="login-wrapper">

                {/* 5.2 Login heading */}

                <div className="login-heading">

                    <h1>
                        {isAdmin ? "Admin Login" : "Welcome back."}
                    </h1>

                    <p>
                        {isAdmin
                            ? "Sign in to manage your store."
                            : "Sign in to your account."}
                    </p>

                </div>


                {/* 5.3 Login form */}

                <form
                    className="login-form"
                    onSubmit={handleLogin}
                >

                    {/* 5.4 Username input */}

                    <div className="login-field">

                        <label htmlFor="username">
                            Email
                        </label>

                        <input
                            id="username"
                            type="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            value={username}
                            onChange={e =>
                                setUsername(e.target.value)
                            }
                            required
                        />

                    </div>


                    {/* 5.5 Password input */}

                    <div className="login-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="password-wrapper">

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                value={password}
                                onChange={e =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                            {/* Show and hide password */}

                            <button
                                type="button"
                                className="password-toggle"
                                aria-pressed={showPassword}
                                onClick={() =>
                                    setShowPassword(prev => !prev)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>


                   {/* 5.6 Login button */}

<button
    type="submit"
    className="login-button"
    disabled={isSubmitting}
>

    {isSubmitting ? "Signing in..." : "Sign in →"}

</button>

                    {/* 5.7 Status message */}

                    {message && (

                        <p
                            className="login-message"
                            role="status"
                        >
                            {message}
                        </p>

                    )}


                   {/* ==========================================
    5.8 ACCOUNT RELATED BUTTONS
    ========================================== */}

<div className="account-actions">

    {/* 5.8.1 Create account button */}

    <button

        type="button"

        onClick={onRegister}

        disabled={isAdmin}

    >

        Create Account

    </button>


    {/* 5.8.2 Forgot password button */}

    <button

        type="button"

        onClick={() => {

            if (isAdmin) {

                setMessage(
                    "Contact your administrator for password recovery."
                );

            } else {

                onForgotPassword();

            }

        }}

    >

        Forgot Password?

    </button>

</div>

{/* END OF BLOCK 5.8 */}
{/* NEXT: BLOCK 5.9 - HORIZONTAL DIVIDER */}


                    {/* 5.9 Horizontal divider */}

                    <hr className="login-divider" />


                    {/* 5.10 Switch login mode */}

                    <button
                        type="button"
                        className="admin-button"
                        onClick={switchLoginMode}
                    >

                        {isAdmin
                            ? "Back to Customer Login"
                            : "Admin Login"}

                    </button>

                    {/* 5.11 Quick HR Demo Access */}

                    <div className="demo-section">
                        <p className="demo-label">Quick Demo Access</p>
                        <div className="demo-buttons">
                            <button
                                type="button"
                                className="demo-button"
                                disabled={isSubmitting}
                                onClick={async () => {
                                    if (isSubmitting) return;
                                    setIsSubmitting(true);
                                    setMessage("");
                                    try {
                                        await ensureDemoCustomer();
                                        const err = await onLogin("demo.customer@mestore.demo", "Demo@1234", false);
                                        setMessage(err || "");
                                    } catch (error) {
                                        setMessage(error.message || "Demo login failed.");
                                    } finally {
                                        setIsSubmitting(false);
                                    }
                                }}
                            >
                                Demo Customer
                            </button>
                            <button
                                type="button"
                                className="demo-button demo-button-admin"
                                disabled={isSubmitting}
                                onClick={async () => {
                                    if (isSubmitting) return;
                                    setIsSubmitting(true);
                                    setMessage("");
                                    try {
                                        const err = await onLogin("demo.admin@mestore.demo", "Admin@1234", true);
                                        setMessage(err || "");
                                    } catch (error) {
                                        setMessage(error.message || "Demo admin login failed.");
                                    } finally {
                                        setIsSubmitting(false);
                                    }
                                }}
                            >
                                Demo Admin
                            </button>
                        </div>
                    </div>

                </form>

            </main>


            {/* 5.11 Copyright */}

            <footer className="login-footer">

                © {new Date().getFullYear()} {STORE_NAME}.

            </footer>

        </div>
    );
}


// ==========================================
// 6. EXPORT COMPONENT
// ==========================================

export default Login;