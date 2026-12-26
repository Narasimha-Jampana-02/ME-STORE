/*
==================================================
           PRODUCT DETAILS - CODE INDEX
==================================================

1. CSS import
2. Component and props
3. Product validation
4. Cart quantity and stock validation
5. Product details UI
   5.1 Back button
   5.2 Product image
   5.3 Product information
   5.4 Product description
   5.5 Add to Cart button
6. Export component

==================================================
*/


// ==========================================
// 1. CSS IMPORT
// ==========================================

import "./ProductDetails.css";


// ==========================================
// 2. COMPONENT AND PROPS
// ==========================================

function ProductDetails({
    product,
    cart,
    onAddToCart,
    onNavigate
}) {


    // ==========================================
    // 3. PRODUCT VALIDATION
    // ==========================================

    // Product available ga undo ledo check

    if (!product) {

        return (

            <div className="product-details-container">

                <h2>Product not found.</h2>

                <button
                    className="details-back-button"
                    onClick={() => onNavigate("dashboard")}
                >
                    Back to Products
                </button>

            </div>

        );
    }


    // ==========================================
    // 4. CART QUANTITY AND STOCK CHECK
    // ==========================================

    // Product cart lo already undo ledo check

    const cartQuantity = cart.find(
        item => item.id === product.id
    )?.quantity || 0;


    // Stock available undo ledo check

    const canAdd =

        product.stock > 0 &&
        cartQuantity < product.stock;



    // ==========================================
    // 5. PRODUCT DETAILS UI
    // ==========================================

    return (

        <main className="product-details-container">


            {/* 5.1 Back button */}

            <button
                className="details-back-button"
                onClick={() =>
                    onNavigate("dashboard")
                }
            >

                ← Back to Products

            </button>



            <div className="product-details-layout">


                {/* 5.2 Product image */}

                <div className="details-image-box">

                    {product.image ? (

                        <img
                            src={product.image}
                            alt={product.name}
                            className="details-image"
                        />

                    ) : (

                        <p>No image available.</p>

                    )}

                </div>



                {/* 5.3 Product information */}

                <div className="details-information">

                    <span className="details-category">

                        {product.category}

                    </span>


                    <h1>{product.name}</h1>


                    {/* Product rating */}

                    {product.rating != null && (

                        <p className="details-rating">

                            ★ {product.rating}

                        </p>

                    )}


                    {/* Product price */}

                    <h2 className="details-price">

                        ${product.price.toFixed(2)}

                    </h2>


                    {/* Product availability */}

                    <p
                        className={
                            product.stock > 0
                                ? "details-in-stock"
                                : "details-out-of-stock"
                        }
                    >

                        {product.stock > 0
                            ? `In Stock (${product.stock} available)`
                            : "Out of Stock"}

                    </p>



                    <hr className="details-divider" />



                    {/* 5.4 Product description */}

                    <h3>About this product</h3>

                    <p className="details-description">

                        {product.description}

                    </p>



                    {/* Product ID */}

                    <p className="details-product-id">

                        Product ID: {product.id}

                    </p>



                    {/* 5.5 Add to Cart button */}

                    <button

                        className="details-cart-button"

                        disabled={!canAdd}

                        onClick={() =>
                            onAddToCart(product)
                        }
                    >

                        {product.stock === 0

                            ? "Out of Stock"

                            : cartQuantity >= product.stock

                                ? "Stock Limit Reached"

                                : "Add to Cart"}

                    </button>



                    {/* Existing cart quantity */}

                    {cartQuantity > 0 && (

                        <p className="details-in-stock">

                            In Cart: {cartQuantity}

                        </p>

                    )}


                </div>

            </div>

        </main>
    );
}



// ==========================================
// 6. EXPORT COMPONENT
// ==========================================

export default ProductDetails;