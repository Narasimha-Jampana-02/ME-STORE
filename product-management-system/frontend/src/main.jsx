// ==========================================
// 1. REACT IMPORTS
// ==========================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";


// ==========================================
// 2. GLOBAL CSS AND APP
// ==========================================

import "./index.css";
import App from "./App.jsx";


// ==========================================
// 3. RENDER REACT APPLICATION
// ==========================================

// Root element lo React application display chestundi
createRoot(document.getElementById("root")).render(

    <StrictMode>

        <App />

    </StrictMode>

);