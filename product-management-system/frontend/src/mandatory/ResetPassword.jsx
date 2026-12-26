// ==========================================
// 1. REQUIRED IMPORTS
// ==========================================

import { useState } from "react";
import { STORE_BRAND_PRIMARY, STORE_BRAND_SECONDARY } from "../config/store";

import { resetPassword } from "../api/auth";

import "./Login.css";


// ==========================================
// 2. RESET PASSWORD COMPONENT
// ==========================================

function ResetPassword({ token, onBack }) {

    // 2.1 New password store chestundi

    const [password, setPassword] = useState("");


    // 2.2 Confirm password

    const [confirmPassword, setConfirmPassword] = useState("");


    // 2.3 Password visibility

    const [showPassword, setShowPassword] = useState(false);


    // 2.4 Status message

    const [message, setMessage] = useState("");


    // 2.5 Loading status

    const [loading, setLoading] = useState(false);


    // 2.6 Reset success status

    const [success, setSuccess] = useState(false);


// ==========================================
// 3. RESET PASSWORD FUNCTION
// ==========================================

    async function handleSubmit(event) {

        event.preventDefault();

        if (loading || success) return;


        // 3.1 Token validation

        if (!token) {

            setMessage("Invalid reset link.");

            return;
        }


        // 3.2 Password length validation

        if (password.length < 8) {

            setMessage("Password must contain at least 8 characters.");

            return;
        }


        // 3.3 Password match validation

        if (password !== confirmPassword) {

            setMessage("Passwords do not match.");

            return;
        }

        setLoading(true);

        setMessage("");

        try {

            // 3.4 Backend API call chestundi

            const data = await resetPassword(

                token,

                password

            );


            // 3.5 Password reset success

            setSuccess(true);

            setMessage(data.message);

            setPassword("");

            setConfirmPassword("");

        } catch (error) {

            // 3.6 Error message display chestundi

            setMessage(

                error.message || "Unable to reset password."

            );

        } finally {

            // 3.7 Loading status stop chestundi

            setLoading(false);

        }
    }


// ==========================================
// 4. RESET PASSWORD UI
// ==========================================

    return (

        <div className="login-container">

            <header className="login-brand">

                {STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span>

            </header>


            <main className="login-wrapper">

                {/* 4.1 Page heading */}

                <div className="login-heading">

                    <h1>Reset password.</h1>

                    <p>Create a new password for your account.</p>

                </div>


                <form

                    className="login-form"

                    onSubmit={handleSubmit}

                >

                    {!success && (

                        <>

                            {/* 4.2 New password */}

                            <div className="login-field">

                                <label htmlFor="new-password">

                                    New Password

                                </label>


                                <div className="password-wrapper">

                                    <input

                                        id="new-password"

                                        type={showPassword ? "text" : "password"}

                                        placeholder="Enter new password"

                                        value={password}

                                        onChange={e =>
                                            setPassword(e.target.value)
                                        }

                                        autoComplete="new-password"

                                        minLength={8}

                                        maxLength={128}

                                        required

                                    />


                                    {/* Show or hide password */}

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


                            {/* 4.3 Confirm password */}

                            <div className="login-field">

                                <label htmlFor="confirm-new-password">

                                    Confirm Password

                                </label>

                                <input

                                    id="confirm-new-password"

                                    type={showPassword ? "text" : "password"}

                                    placeholder="Confirm new password"

                                    value={confirmPassword}

                                    onChange={e =>
                                        setConfirmPassword(e.target.value)
                                    }

                                    autoComplete="new-password"

                                    required

                                />

                            </div>


                            {/* 4.4 Reset password button */}

                            <button

                                type="submit"

                                className="login-button"

                                disabled={loading}

                            >

                                {loading

                                    ? "Resetting Password..."

                                    : "Reset Password →"}

                            </button>

                        </>

                    )}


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


                    {/* 4.6 Back to login */}

                    <button

                        type="button"

                        className="admin-button"

                        disabled={loading}

                        onClick={onBack}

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

export default ResetPassword;