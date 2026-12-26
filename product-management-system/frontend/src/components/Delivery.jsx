/*
==================================================
            DELIVERY - CODE INDEX
==================================================

1. Imports
2. Component and states
3. Total quantity and price calculation
4. Input change handler
5. Place order function
6. Order confirmation
7. Empty cart validation
8. Checkout UI
   8.1 Delivery information
   8.2 Payment method
   8.3 Order summary
   8.4 Place order button
9. Export component

==================================================
*/


// ==========================================
// 1. IMPORTS
// ==========================================

import { useState } from "react";
import "./Delivery.css";


// ==========================================
// 2. DELIVERY COMPONENT AND STATES
// ==========================================

function Delivery({
    username,
    cart,
    profile,
    onPlaceOrder,
    onNavigate
}) {

    // 2.1 Delivery information store chestundi

    const [details, setDetails] = useState({

        name: profile?.name || username.split("@")[0],

        mobile: profile?.mobile || "",

        address: profile?.address || "",

        city: "",

        state: "",

        pincode: "",

        country: "India"

    });


    // 2.2 Error message store chestundi

    const [message, setMessage] = useState("");


    // 2.3 Confirmed order store chestundi

    const [confirmedOrder, setConfirmedOrder] = useState(null);

    // Order request status
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);

// ==========================================
// 3. QUANTITY AND PRICE CALCULATION
// ==========================================

    // 3.1 Total cart quantity

    const totalQuantity = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );


    // 3.2 Total products price

    const subtotal = cart.reduce(

        (total, item) => total + item.price * item.quantity,

        0

    );


    // 3.3 Temporary delivery charge

    const deliveryCharge = 0;


    // 3.4 Final amount

    const totalAmount = subtotal + deliveryCharge;



// ==========================================
// 4. INPUT CHANGE HANDLER
// ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        // Particular field update chestundi

        setDetails(prev => ({

            ...prev,

            [name]: value

        }));
    }


// ==========================================
// 5. PLACE ORDER FUNCTION
// ==========================================

async function handleSubmit(event) {

    // Page refresh prevent chestundi

    event.preventDefault();


    // 5.1 Duplicate order prevent chestundi

    if (isPlacingOrder) return;


    // 5.2 Required fields validation

    if (
        !details.name.trim() ||
        !details.address.trim() ||
        !details.city.trim() ||
        !details.state.trim()
    ) {

        setMessage("Please enter all delivery details.");

        return;
    }


    // 5.3 Mobile number validation

    if (!/^\d{10}$/.test(details.mobile)) {

        setMessage("Enter a valid 10-digit mobile number.");

        return;
    }


    // 5.4 PIN code validation

    if (!/^\d{6}$/.test(details.pincode)) {

        setMessage("Enter a valid 6-digit PIN code.");

        return;
    }


    // 5.5 Cart validation

    if (cart.length === 0) {

        setMessage("Your cart is empty.");

        return;
    }


    // 5.6 Loading status start chestundi

    setIsPlacingOrder(true);

    setMessage("");


    try {

        // 5.7 Delivery data backend ki pass chestundi

        const result = await onPlaceOrder({

            ...details,

            paymentMethod: "Cash on Delivery"

        });


        // 5.8 Order error check

        if (result.error) {

            setMessage(result.error);

            return;
        }


        // 5.9 Confirmed order display chestundi

        setConfirmedOrder(result.order);

        setMessage("");

    } catch (error) {

        // 5.10 Unexpected error display chestundi

        setMessage(

            error.message || "Unable to place order."

        );

    } finally {

        // 5.11 Loading status stop chestundi

        setIsPlacingOrder(false);

    }
}


// ==========================================
// END OF BLOCK 5
// ==========================================

// ==========================================
// 6. ORDER CONFIRMATION
// ==========================================

    if (confirmedOrder) {

        return (

            <main className="delivery-container">

                <div className="order-success">

                    <div className="success-icon">

                        ✓

                    </div>

                    <h1>Demo Order Placed!</h1>

                    <p>
                        Your sample order has been created.
                    </p>


                    <div className="confirmation-details">

                        <p>
                            Order ID: {confirmedOrder.id}
                        </p>

                        <p>
                            Total Amount:
                            ${confirmedOrder.total.toFixed(2)}
                        </p>

                        <p>
                            Payment: {confirmedOrder.paymentMethod}
                        </p>

                    </div>


                    <button

                        className="delivery-primary"

                        onClick={() =>
                            onNavigate("dashboard")
                        }
                    >

                        Continue Shopping

                    </button>

                </div>

            </main>

        );
    }



// ==========================================
// 7. EMPTY CART VALIDATION
// ==========================================

    if (cart.length === 0) {

        return (

            <main className="delivery-container">

                <div className="order-success">

                    <h2>Your cart is empty.</h2>

                    <button

                        className="delivery-primary"

                        onClick={() =>
                            onNavigate("dashboard")
                        }
                    >

                        Continue Shopping

                    </button>

                </div>

            </main>

        );
    }



// ==========================================
// 8. CHECKOUT UI
// ==========================================

    return (

        <main className="delivery-container">


            {/* Checkout heading */}

            <button

                className="delivery-back"

                onClick={() =>
                    onNavigate("cart")
                }
            >

                ← Back to Cart

            </button>


            <h1>Checkout</h1>


            <form

                className="delivery-layout"

                onSubmit={handleSubmit}
            >


                <div className="delivery-main">


                    {/* 8.1 Delivery information */}

                    <section className="delivery-card">

                        <h2>Delivery Information</h2>


                        <div className="delivery-fields">


                            {/* Full Name */}

                            <label>

                                Full Name

                                <input

                                    name="name"

                                    type="text"

                                    value={details.name}

                                    onChange={handleChange}

                                    required

                                />

                            </label>



                            {/* Mobile number */}

                            <label>

                                Mobile Number

                                <input

                                    name="mobile"

                                    type="tel"

                                    inputMode="numeric"

                                    maxLength={10}

                                    placeholder="Enter mobile number"

                                    value={details.mobile}

                                    onChange={handleChange}

                                    required

                                />

                            </label>



                            {/* City */}

                            <label>

                                City

                                <input

                                    name="city"

                                    type="text"

                                    value={details.city}

                                    onChange={handleChange}

                                    required

                                />

                            </label>



                            {/* State */}

                            <label>

                                State

                                <input

                                    name="state"

                                    type="text"

                                    value={details.state}

                                    onChange={handleChange}

                                    required

                                />

                            </label>



                            {/* PIN code */}

                            <label>

                                PIN Code

                                <input

                                    name="pincode"

                                    type="text"

                                    inputMode="numeric"

                                    maxLength={6}

                                    value={details.pincode}

                                    onChange={handleChange}

                                    required

                                />

                            </label>



                            {/* Country */}

                            <label>

                                Country

                                <input

                                    type="text"

                                    value={details.country}

                                    readOnly

                                />

                            </label>

                        </div>



                        {/* Full delivery address */}

                        <label className="delivery-address">

                            Full Delivery Address

                            <textarea

                                name="address"

                                rows="4"

                                placeholder="House number, street, area..."

                                value={details.address}

                                onChange={handleChange}

                                required

                            />

                        </label>

                    </section>



                    {/* 8.2 Payment method */}

                    <section className="delivery-card">

                        <h2>Payment Method</h2>

                        <label className="payment-option">

                            <input

                                type="radio"

                                name="payment"

                                value="COD"

                                checked

                                readOnly

                            />

                            Cash on Delivery

                        </label>

                        <p className="delivery-note">

                            This is a demo checkout. No actual payment
                            or delivery will occur.

                        </p>

                    </section>

                </div>



                {/* 8.3 Order summary */}

                <aside className="delivery-summary">

                    <h2>Order Summary</h2>


                    {/* Selected products */}

                    <div className="delivery-products">

                        {cart.map(item => (

                            <div

                                className="delivery-product"

                                key={item.id}
                            >


                                {/* Product image */}

                                {item.image && (

                                    <img

                                        src={item.image}

                                        alt={item.name}

                                        loading="lazy"

                                    />

                                )}


                                <div>

                                    <strong>{item.name}</strong>

                                    <p>
                                        Quantity: {item.quantity}
                                    </p>

                                </div>


                                <span>

                                    ${(
                                        item.price * item.quantity
                                    ).toFixed(2)}

                                </span>

                            </div>

                        ))}

                    </div>



                    {/* Total quantity */}

                    <div className="delivery-summary-row">

                        <span>Total Items</span>

                        <strong>{totalQuantity}</strong>

                    </div>



                    {/* Subtotal */}

                    <div className="delivery-summary-row">

                        <span>Subtotal</span>

                        <strong>${subtotal.toFixed(2)}</strong>

                    </div>



                    {/* Delivery charge */}

                    <div className="delivery-summary-row">

                        <span>Demo Delivery Charge</span>

                        <strong>
                            ${deliveryCharge.toFixed(2)}
                        </strong>

                    </div>


                    <hr className="delivery-divider" />


                    {/* Final amount */}

                    <div className="delivery-total">

                        <span>Total Amount</span>

                        <h2>
                            ${totalAmount.toFixed(2)}
                        </h2>

                    </div>



                    {/* 8.4 Place order button */}

                    <button

                        type="submit"

                        className="delivery-primary"

                    >

                        Place Demo Order →

                    </button>



                    {/* Error message */}

                    {message && (

                        <p

                            className="delivery-error"

                            role="alert"

                        >

                            {message}

                        </p>

                    )}

                </aside>

            </form>

        </main>
    );
}



// ==========================================
// 9. EXPORT COMPONENT
// ==========================================

export default Delivery;