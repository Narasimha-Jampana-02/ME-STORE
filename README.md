# 🛒 Me Store — Full-Stack E-Commerce Platform

![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/ORM-SQLAlchemy%202-D71F00?style=for-the-badge)

**Me Store** is a full-stack e-commerce web application built with **React (Vite)**, **FastAPI**, and **PostgreSQL**. Designed with a clean **60–30–10 e-commerce UI**, secure **JWT + Argon2** authentication, an end-to-end **shopping cart & checkout flow**, and a dedicated **Admin Inventory Dashboard**.

---

## ✨ Key Features

### Customer Experience
- **Product Discovery & Search:** Browse products with ratings, pricing, category tags, live search filtering, and stock availability indicators.
- **Product Details View:** Dedicated product page with full descriptions, stock status, and instant add-to-cart actions.
- **Shopping Cart & Checkout:** Persistent cart management, quantity updates, and a guided delivery & order confirmation workflow.
- **User Profile & Order History:** Manage customer profile details and view past orders.

### Security & Authentication
- **JWT-Based Auth:** Stateless access token authentication using `PyJWT`.
- **Argon2 Password Hashing:** Industry-standard password hashing via `argon2-cffi` and `pwdlib`.
- **Password Recovery Flow:** Tokenized email-based forgot/reset password workflow with expiring reset links.

### Admin & Inventory Management
- **Admin Dashboard:** Role-protected admin panel for creating, editing, and deleting products.
- **Product Image Uploads:** Multipart image upload support processed on the backend (`Pillow` + `python-multipart`).
- **Database Seeding & Admin Utilities:** Built-in scripts for seeding initial catalog data (`seed_products.py`) and managing admin accounts (`create_admin.py`, `reset_admin.py`).

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, CSS3 (CSS Variables, Responsive Design) |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic 2 |
| **Database & ORM** | PostgreSQL, SQLAlchemy 2, Alembic, `psycopg2-binary` |
| **Security** | PyJWT, Argon2 (`argon2-cffi`, `pwdlib`), `email-validator` |

---

## 📁 Project Structure

```text
ME-STORE/
└── product-management-system/
    ├── backend/
    │   ├── main.py                # FastAPI app, routes, CORS & startup
    │   ├── database.py            # PostgreSQL engine & session setup
    │   ├── database_models.py     # SQLAlchemy ORM models
    │   ├── models.py              # Pydantic request/response schemas
    │   ├── auth.py                # JWT & Argon2 authentication helpers
    │   ├── password_recovery.py   # Forgot & reset password endpoints
    │   ├── email_service.py       # SMTP email notifications
    │   ├── seed_products.py       # Initial product catalog seeder
    │   ├── create_admin.py        # Admin account creation utility
    │   └── requirements.txt       # Python dependencies
    └── frontend/
        ├── index.html
        ├── package.json
        └── src/
            ├── api/               # Modular API clients (auth, products, cart, orders, profile)
            ├── components/        # Navbar, Dashboard, ProductDetails, Cart, Delivery, Footer, SearchBar
            ├── config/store.js    # Centralized store branding config
            └── mandatory/         # Login, Register, ForgotPassword, ResetPassword, Profile, Admin
```

---

## 🚀 Local Setup & Installation

### Prerequisites
- **Node.js** (v18+)
- **Python** (3.10+)
- **PostgreSQL**

### 1. Clone the Repository
```bash
git clone https://github.com/Narasimha-Jampana-02/ME-STORE.git
cd ME-STORE/product-management-system
```

### 2. Backend Setup (`FastAPI + PostgreSQL`)
```bash
cd backend
python -m venv myvenv

# Windows
.\myvenv\Scripts\activate
# macOS/Linux
# source myvenv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside `backend/` with your PostgreSQL and JWT/SMTP settings:
```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=me_store
SECRET_KEY=your_jwt_secret
```

Seed products and start the API server:
```bash
python seed_products.py
python create_admin.py
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```
- API Docs (Swagger UI): `http://127.0.0.1:8000/docs`

### 3. Frontend Setup (`React + Vite`)
```bash
cd ../frontend
npm install
npm run dev
```
- App URL: `http://localhost:5173`

---

## 👤 Author

**Narasimha Jampana**
- GitHub: [@Narasimha-Jampana-02](https://github.com/Narasimha-Jampana-02)
- Email: narasimhjampana12@gmail.com
