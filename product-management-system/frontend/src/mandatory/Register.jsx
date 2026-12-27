// ==========================================
// 1. IMPORTS
// ==========================================

import { useState } from "react";
import {
    STORE_BRAND_PRIMARY,
    STORE_BRAND_SECONDARY,
    STORE_NAME,
} from "../config/store";
import { registerUser } from "../api/auth";
import "./Login.css";


// ==========================================
// 2. REGISTER COMPONENT
// ==========================================

function Register({ onBack }) {

    // 2.1 Registration details store chestundi

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);


    // ==========================================
    // 3. REGISTRATION FUNCTION
    // ==========================================

    async function handleRegister(event) {

        event.preventDefault();

        if (isSubmitting) return;

        const cleanUsername = username.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!/^[a-zA-Z0-9_ -]{3,30}$/.test(cleanUsername)) {
            setMessage("Username must be 3-30 characters (letters, numbers, spaces, _ or -).");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
            setMessage("Please enter a valid email address.");
            return;
        }

        if (cleanEmail.endsWith("@gmai.com") || cleanEmail.endsWith("@gmial.com")) {
            setMessage("Did you mean @gmail.com? Please check your email spelling.");
            return;
        }

        if (typeof password !== "string" || password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {

            setMessage("Passwords do not match.");

            return;
        }

        setIsSubmitting(true);
        setMessage("");

        try {

            // Database lo customer create chestundi

            await registerUser({

                username: username.trim(),
                email: email.trim(),
                password: password

            });

            window.alert("Account created successfully!");

            onBack();

        } catch (error) {

            setMessage(error.message || "Registration failed.");

        } finally {

            setIsSubmitting(false);

        }
    }


    // ==========================================
    // 4. REGISTRATION UI
    // ==========================================

    return (

        <div className="login-container">

            <header className="login-brand">

                {STORE_BRAND_PRIMARY}<span>{STORE_BRAND_SECONDARY}</span>

            </header>

            <main className="login-wrapper">

                <div className="login-heading">

                    <h1>Create Account.</h1>

                    <p>Join {STORE_NAME}.</p>

                </div>

                <form
                    className="login-form"
                    onSubmit={handleRegister}
                >

                    {/* 4.1 Username */}

                    <div className="login-field">

                        <label htmlFor="register-username">
                            Username
                        </label>

                        <input
                            id="register-username"
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            autoComplete="username"
                            minLength={3}
                            maxLength={100}
                            pattern="[A-Za-z0-9]+"
                            required
                        />

                    </div>


                    {/* 4.2 Email */}

                    <div className="login-field">

                        <label htmlFor="register-email">
                            Email
                        </label>

                        <input
                            id="register-email"
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />

                    </div>


                    {/* 4.3 Password */}

                    <div className="login-field">

                        <label htmlFor="register-password">
                            Password
                        </label>

                        <input
                            id="register-password"
                            type="password"
                            placeholder="Minimum 8 characters"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            maxLength={128}
                            required
                        />

                    </div>


                    {/* 4.4 Confirm password */}

                    <div className="login-field">

                        <label htmlFor="confirm-password">
                            Confirm Password
                        </label>

                        <input
                            id="confirm-password"
                            type="password"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={e =>
                                setConfirmPassword(e.target.value)
                            }
                            autoComplete="new-password"
                            required
                        />

                    </div>


                    {/* 4.5 Create account button */}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={isSubmitting}
                    >

                        {isSubmitting
                            ? "Creating Account..."
                            : "Create Account →"}

                    </button>


                    {/* 4.6 Error message */}

                    {message && (

                        <p className="login-message" role="status">

                            {message}

                        </p>

                    )}


                    <hr className="login-divider" />


                    {/* 4.7 Back to login */}

                    <button
                        type="button"
                        className="admin-button"
                        onClick={onBack}
                        disabled={isSubmitting}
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

export default Register;