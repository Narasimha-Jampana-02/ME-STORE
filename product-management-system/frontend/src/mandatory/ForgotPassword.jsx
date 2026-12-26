// ==========================================
// 1. REQUIRED IMPORTS
// ==========================================

import { useState } from "react";
import { STORE_BRAND_PRIMARY, STORE_BRAND_SECONDARY } from "../config/store";

import { forgotPassword } from "../api/auth";

import "./Login.css";


// ==========================================
// 2. FORGOT PASSWORD COMPONENT
// ==========================================

function ForgotPassword({ onBack }) {

    // 2.1 Registered email store chestundi

    const [email, setEmail] = useState("");


    // 2.2 Status message

    const [message, setMessage] = useState("");


    // 2.3 Request loading status

    const [loading, setLoading] = useState(false);


// ==========================================
// 3. SEND RESET LINK FUNCTION
// ==========================================

    async function handleSubmit(event) {

        // Page refresh prevent chestundi

        event.preventDefault();

        if (loading) return;

        setLoading(true);

        setMessage("");

        try {

            // 3.1 Backend API call chestundi

            const data = await forgotPassword(

                email.trim()

            );


            // 3.2 Response message display chestundi

            setMessage(data.message);

        } catch (error) {

            // 3.3 Error message display chestundi

            setMessage(

                error.message || "Unable to send reset link."

            );

        } finally {

            // 3.4 Loading status stop chestundi

            setLoading(false);

        }
    }


// ==========================================
// 4. FORGOT PASSWORD UI
// ==========================================

    return (

        <div className="login-container">

            {/* 4.1 Brand name */}

            <header className="login-brand">

                {STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span>

            </header>


            <main className="login-wrapper">

                {/* 4.2 Page heading */}

                <div className="login-heading">

                    <h1>Forgot password?</h1>

                    <p>
                        Enter your registered email.
                    </p>

                </div>


                {/* 4.3 Email form */}

                <form

                    className="login-form"

                    onSubmit={handleSubmit}

                >

                    <div className="login-field">

                        <label htmlFor="reset-email">

                            Email

                        </label>

                        <input

                            id="reset-email"

                            type="email"

                            placeholder="Enter registered email"

                            value={email}

                            onChange={e => setEmail(e.target.value)}

                            autoComplete="email"

                            required

                        />

                    </div>


                    {/* 4.4 Send reset link button */}

                    <button

                        type="submit"

                        className="login-button"

                        disabled={loading}

                    >

                        {loading

                            ? "Sending..."

                            : "Send Reset Link →"}

                    </button>


                    {/* 4.5 Status message */}

                    {message && (

                        <p

                            className="login-message"

                            role="status"

                        >

                            {message}

                        </p>

                    )}


                    <hr className="login-divider" />


                    {/* 4.6 Back to login button */}

                    <button

                        type="button"

                        className="admin-button"

                        onClick={onBack}

                        disabled={loading}

                    >

                        Back to Login

                    </button>

                </form>

            </main>

        </div>

    );
}


// ==========================================
// 5. EXPORT COMPONENT
// ==========================================

export default ForgotPassword;