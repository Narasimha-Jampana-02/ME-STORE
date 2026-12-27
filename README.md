# 🛒 Me Store — Full-Stack E-Commerce Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-me--store--12.web.app-FFE500?style=for-the-badge&logo=firebase&logoColor=111827)](https://me-store-12.web.app)
![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%208-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![Firebase](https://img.shields.io/badge/Cloud-Firebase%20Auth%20%2B%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=111827)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)

> **Live Storefront:** **https://me-store-12.web.app**
> **1-Click Reviewer Access:** Click **"Demo Customer"** on the login screen to explore the live catalog, shopping cart, checkout flow, and order history instantly—no signup required.

**Me Store** is a production-deployed, full-stack e-commerce platform built with **React 19 (Vite)**, **Firebase (Hosting, Authentication & Cloud Firestore)**, and a **FastAPI + PostgreSQL** backend architecture. It demonstrates end-to-end engineering across UI/UX design, client-server state management, zero-trust database security rules, and cloud deployment.

---

## 🎯 Why This Project Stands Out (Engineering Highlights)

- **Zero-Trust Cloud Firestore Security Rules (`firestore.rules`):**
  - Enforces strict schema, type, and size validation on every document write.
  - Prevents privilege escalation (`role == "customer"` enforced on registration; `role`, `email`, and `username` immutable on profile updates).
  - Isolates customer carts (`users/{uid}/cart`) and orders (`orders/{orderId}`) to authenticated owners, while restricting product catalog mutations to verified admins.
- **Production Cloud Deployment & Cache Hygiene:**
  - Deployed on **Firebase Hosting** with SPA URL rewrites, `cleanUrls`, and `Cache-Control: no-cache, no-store, must-revalidate` on `/index.html` to eliminate stale-bundle issues across releases.
  - Integrated **Firebase Authentication** (Email/Password + password recovery) with strict client-side input validation and user-friendly error mapping.
- **Dual-Stack Architecture (Serverless + REST API):**
  - **Live Production Stack:** React + Firebase Auth + Cloud Firestore + Firebase Hosting.
  - **Included REST Backend:** Complete **Python FastAPI + SQLAlchemy 2 + PostgreSQL** service with **PyJWT** stateless auth, **Argon2** password hashing, **Alembic** migrations, and multipart image uploads.
- **Scalable E-Commerce UI (60–30–10 Design System):**
  - Built with a responsive CSS variable theme (`#F9FAFB` canvas, `#111827` navigation/footer, `#FFE500` high-contrast CTAs) and centralized branding config (`src/config/store.js`).

---

## ✨ Core Features

### Customer Experience
- **Product Discovery & Live Search:** Browse products with ratings, pricing, category tags, search filtering, and real-time stock status.
- **Product Detail View:** Full product descriptions, availability badges, and instant add-to-cart actions.
- **Persistent Shopping Cart & Checkout:** Firestore-backed cart (`users/{uid}/cart`) with quantity updates, item removal, and an end-to-end delivery & order confirmation workflow.
- **Profile & Order History:** Editable customer profile and chronological order tracking.

### Admin & Inventory Management
- **Role-Protected Admin Dashboard:** View store metrics (total products, total stock), search inventory, and perform full product CRUD.
- **1-Click Catalog Seeding:** Batch-writes 30 sample products (`writeBatch`) into Cloud Firestore from `sampleProducts.json`.
- **Image Handling:** Supports both external CDN URLs and local image uploads.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, CSS3 (60–30–10 Design System, Responsive Layout) |
| **Cloud & Auth (Live)** | Firebase Hosting, Firebase Authentication, Cloud Firestore, Firestore Security Rules |
| **REST Backend (Included)** | Python, FastAPI, Uvicorn, Pydantic 2, SQLAlchemy 2, Alembic |
| **Relational DB & Security** | PostgreSQL (`psycopg2-binary`), PyJWT, Argon2 (`argon2-cffi`, `pwdlib`), `email-validator` |

---

## 📁 Project Structure

```text
ME-STORE/
└── product-management-system/
    ├── frontend/
    │   ├── firebase.json              # Hosting rewrites, cache headers, Firestore & Auth config
    │   ├── firestore.rules            # Zero-trust Cloud Firestore security rules
    │   ├── firestore.indexes.json     # Firestore index definitions
    │   ├── index.html
    │   ├── package.json
    │   └── src/
    │       ├── api/                   # Firebase Auth & Firestore service modules (auth, products, cart, orders, profile)
    │       ├── components/            # Navbar, Dashboard, ProductDetails, Cart, Delivery, Footer, SearchBar
    │       ├── config/                # firebase.js (SDK init) & store.js (centralized branding)
    │       ├── data/                  # sampleProducts.json (catalog seed data)
    │       └── mandatory/             # Login (+ 1-click Demo Customer), Register, ForgotPassword, Profile, Admin
    └── backend/                       # FastAPI + PostgreSQL REST API implementation
        ├── main.py                    # FastAPI app, routes & CORS
        ├── database.py                # PostgreSQL engine & session factory
        ├── database_models.py         # SQLAlchemy ORM models
        ├── auth.py                    # JWT & Argon2 authentication
        ├── password_recovery.py       # Tokenized password reset flow
        └── requirements.txt           # Python dependencies
```

---

## 🚀 Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/Narasimha-Jampana-02/ME-STORE.git
cd ME-STORE/product-management-system/frontend
```

### 2. Install & Start Frontend (Connected to Firebase)
```bash
npm install
npm run dev
```
- Open `http://localhost:5173` and click **Demo Customer** for instant access.

### 3. Deploy to Firebase Hosting & Firestore
```bash
npm run build
npx -y firebase-tools@latest deploy --only firestore,hosting
```

---

## 👤 Author

**Narasimha Jampana** — Full-Stack Developer
- **Live App:** [me-store-12.web.app](https://me-store-12.web.app)
- **GitHub:** [@Narasimha-Jampana-02](https://github.com/Narasimha-Jampana-02)
- **Email:** narasimhajampana01@gmail.com
