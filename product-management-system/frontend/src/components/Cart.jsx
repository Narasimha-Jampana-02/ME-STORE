/*
==================================================
                CART - CODE INDEX
==================================================

1. CSS imports
2. Cart component and props
3. Total quantity calculation
4. Total price calculation
5. Cart UI
   5.1 Cart heading
   5.2 Empty cart message
   5.3 Cart product list
   5.4 Quantity controls
   5.5 Remove product
   5.6 Order summary
   5.7 Checkout button
6. Export component

==================================================
*/


// ==========================================
// 1. CSS IMPORT
// ==========================================

import "./Cart.css";



// ==========================================
// 2. CART COMPONENT AND PROPS
// ==========================================

function Cart({
    cart,
    onIncrease,
    onDecrease,
    onRemove,
    onCheckout,
    onNavigate
}) {


    // ==========================================
    // 3. TOTAL QUANTITY CALCULATION
    // ==========================================

    // Cart lo total items count chestundi

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );



    // ==========================================
    // 4. TOTAL PRICE CALCULATION
    // ==========================================

    // Price * quantity total calculate chestundi

    const totalPrice = cart.reduce(
        (total, item) =>

            total + item.price * item.quantity,

        0
    );



    // ==========================================
    // 5. CART UI
    // ==========================================

    return (

        <main className="cart-container">


            {/* 5.1 Cart heading */}

            <div className="cart-heading">

                <h1>Shopping Cart</h1>

                <p>{totalQuantity} items in your cart</p>

            </div>



            {/* 5.2 Empty cart message */}

            {cart.length === 0 ? (

                <div className="empty-cart">

                    <h2>Your cart is empty</h2>

                    <p>Explore our products and start shopping.</p>

                    <button
                        className="cart-primary"
                        onClick={() =>
                            onNavigate("dashboard")
                        }
                    >

                        Continue Shopping

                    </button>

                </div>

            ) : (


                <div className="cart-layout">


                    {/* 5.3 Cart product list */}

                    <section className="cart-products">

                        {cart.map(item => (

                            <article
                                className="cart-product"
                                key={item.id}
                            >


                                {/* Product image */}

                                {item.image && (

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-product-image"
                                        loading="lazy"
                                    />

                                )}



                                {/* Product information */}

                                <div className="cart-product-info">

                                    <span className="cart-category">

                                        {item.category}

                                    </span>

                                    <h3>{item.name}</h3>

                                    <p>

                                        ${item.price.toFixed(2)}

                                    </p>



                                    {/* 5.4 Quantity controls */}

                                    <div className="quantity-controls">


                                        {/* Decrease quantity */}

                                        <button

                                            aria-label={
                                                `Decrease ${item.name} quantity`
                                            }

                                            disabled={item.quantity <= 1}

                                            onClick={() =>
                                                onDecrease(item.id)
                                            }
                                        >

                                            −

                                        </button>



                                        {/* Current quantity */}

                                        <span>

                                            {item.quantity}

                                        </span>



                                        {/* Increase quantity */}

                                        <button

                                            aria-label={
                                                `Increase ${item.name} quantity`
                                            }

                                            disabled={
                                                item.quantity >= item.stock
                                            }

                                            onClick={() =>
                                                onIncrease(item.id)
                                            }
                                        >

                                            +

                                        </button>

                                    </div>


                                    {/* Stock limit */}

                                    {item.quantity >= item.stock && (

                                        <small className="cart-stock-limit">

                                            Available stock limit reached

                                        </small>

                                    )}

                                </div>



                                {/* Product subtotal */}

                                <div className="cart-product-total">

                                    <h3>

                                        ${(
                                            item.price * item.quantity
                                        ).toFixed(2)}

                                    </h3>



                                    {/* 5.5 Remove product */}

                                    <button

                                        className="cart-remove"

                                        onClick={() =>
                                            onRemove(item.id)
                                        }
                                    >

                                        Remove

                                    </button>

                                </div>

                            </article>

                        ))}

                    </section>



                    {/* 5.6 Order summary */}

                    <aside className="cart-summary">

                        <h2>Order Summary</h2>


                        <div className="cart-summary-row">

                            <span>Total Items</span>

                            <strong>{totalQuantity}</strong>

                        </div>


                        <div className="cart-summary-row">

                            <span>Subtotal</span>

                            <strong>

                                ${totalPrice.toFixed(2)}

                            </strong>

                        </div>


                        <div className="cart-summary-row">

                            <span>Delivery</span>

                            <span>Calculated at checkout</span>

                        </div>


                        <hr className="cart-divider" />


                        <div className="cart-grand-total">

                            <span>Items Total</span>

                            <h2>${totalPrice.toFixed(2)}</h2>

                        </div>



                        {/* 5.7 Checkout button */}

                        <button

                            className="cart-primary"

                            onClick={onCheckout}
                        >

                            Proceed to Checkout →

                        </button>



                        {/* Continue shopping */}

                        <button

                            className="cart-continue"

                            onClick={() =>
                                onNavigate("dashboard")
                            }
                        >

                            Continue Shopping

                        </button>

                    </aside>

                </div>

            )}

        </main>
    );
}



// ==========================================
// 6. EXPORT COMPONENT
// ==========================================

export default Cart;