// ==========================================
// 1. IMPORTS
// ==========================================

import { useState } from "react";
import "./Dashboard.css";
import SearchBar from "./SearchBar";


// ==========================================
// 2. DASHBOARD COMPONENT
// ==========================================

function Dashboard({

    // Customer username
    username,

    // API products data
    products,

    // Current cart products
    cart,

    // Add to Cart function
    onAddToCart,

    // View Details function
    onViewDetails

}) {

    // 2.1 Search input value

    const [search, setSearch] = useState("");


    // 2.2 Selected category

    const [category, setCategory] = useState("all");


// ==========================================
// END OF BLOCK 2
// NEXT: BLOCK 3 - UNIQUE CATEGORIES
// ==========================================


    // ==========================================
    // 3. UNIQUE CATEGORIES
    // ==========================================

    // Duplicate categories remove chestundi
    const categories = [
        ...new Set(
            products
                .map(product => product.category)
                .filter(Boolean)
        )
    ];


    // ==========================================
    // 4. PRODUCT FILTERING
    // ==========================================

    const filteredProducts = products.filter(product => {

        // Search matching check
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        // Category matching check
        const matchesCategory =
            category === "all" ||
            product.category === category;

        // Rendu conditions true ayithe product vastundi
        return matchesSearch && matchesCategory;

    });


    // ==========================================
    // 5. DASHBOARD UI
    // ==========================================

    return (

        <div className="dashboard-container">


            <main className="dashboard-content">

                {/* 5.2 Welcome heading */}

                <h1>Welcome, {username}.</h1>
                <p>Explore our products.</p>


                {/* ==========================================
    5.3 SEARCH AND CATEGORY FILTER
    ========================================== */}

<div className="dashboard-filters">

    {/* Reusable SearchBar component */}

    <SearchBar

        value={search}

        onChange={setSearch}

        placeholder="Search products..."

    />


    {/* Category filter */}

    <select

        className="category-filter"

        aria-label="Product category"

        value={category}

        onChange={e =>
            setCategory(e.target.value)
        }

    >

        <option value="all">
            All Categories
        </option>

        {categories.map(item => (

            <option key={item} value={item}>

                {item}

            </option>

        ))}

    </select>

</div>


                {/* 5.4 Product count */}

                <h3>
                    Products ({filteredProducts.length})
                </h3>


               {/* ==========================================
    5.5 PRODUCTS GRID
    ========================================== */}

<div className="dashboard-products">

    {filteredProducts.map(product => (

        <article
            className="dashboard-product"
            key={product.id}
        >


            {/* 5.5.1 Product image */}

            {product.image ? (

                <img
                    className="product-image"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />

            ) : (

                <div className="product-no-image">
                    No image available
                </div>

            )}


            {/* 5.5.2 Product category */}

            <span className="product-category">
                {product.category}
            </span>


            {/* 5.5.3 Product name */}

            <h3>{product.name}</h3>


            {/* 5.5.4 Product description */}

            <p>{product.description}</p>


            {/* 5.5.5 Product rating */}

            {product.rating != null && (

                <span className="product-rating">
                    ★ {product.rating}
                </span>

            )}


            {/* 5.5.6 Product price */}

            <h2 className="product-price">

                ${product.price.toFixed(2)}

            </h2>


            {/* 5.5.7 Product stock */}

<p>Stock: {product.stock}</p>


{/* 5.5.8 Product availability */}

<span
    className={
        product.stock > 0
            ? "in-stock"
            : "out-of-stock"
    }
>

    {product.stock > 0
        ? "In Stock"
        : "Out of Stock"}

</span>


{/* ==========================================
    5.5.9 PRODUCT ACTION BUTTONS
    ========================================== */}

<div className="product-actions">

    {/* View Details button */}

    <button
        className="view-details-button"
        onClick={() => onViewDetails(product)}
    >

        View Details

    </button>


    {/* Add to Cart button */}

    <button

        className="add-to-cart-button"

        disabled={

            product.stock <= 0 ||

            (
                cart.find(
                    item => item.id === product.id
                )?.quantity || 0

            ) >= product.stock

        }

        onClick={() => onAddToCart(product)}
    >

        {product.stock <= 0

            ? "Out of Stock"

            : "Add to Cart"}

    </button>

</div>


{/* ==========================================
    5.5.10 PRODUCT CART STATUS
    ========================================== */}

{cart.some(item => item.id === product.id) && (

    <p className="dashboard-cart-status">

        ✓ In Cart: {

            cart.find(
                item => item.id === product.id
            ).quantity

        }

    </p>

)}


{/* END OF PRODUCT CARD */}

        </article>

    ))}

</div>

{/* NEXT: BLOCK 5.6 - EMPTY SEARCH RESULT */}
{/* ==========================================
    5.6 EMPTY SEARCH RESULT
    ========================================== */}

{filteredProducts.length === 0 && (

    <p className="empty-result">

        No products found.

    </p>

)}

            </main>

        </div>

        
        
    );
}


// ==========================================
// 6. EXPORT COMPONENT
// ==========================================

export default Dashboard;