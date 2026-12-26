/*
==================================================
              PROFILE - CODE INDEX
==================================================

1. Imports
2. Profile component and states
3. Edit profile function
4. Input change handler
5. Save profile function
6. Cancel editing function
7. Profile avatar
8. Profile UI
   8.1 Profile heading
   8.2 Customer information
   8.3 Personal details
   8.4 Delivery address
   8.5 Save and cancel buttons
   8.6 Order history
   8.7 Account security
   8.8 Logout
9. Export component

==================================================
*/


// ==========================================
// 1. IMPORTS
// ==========================================

import { useState } from "react";
import "./Profile.css";


// ==========================================
// 2. PROFILE COMPONENT AND STATES
// ==========================================

function Profile({

    // Customer profile details
    profile,

    // Customer order history
    orders = [],

    // Save profile function
    onSave,

    // Logout function
    onLogout

}) {

    // 2.1 Editing mode store chestundi

    const [isEditing, setIsEditing] = useState(false);


    // 2.2 Temporary profile details

    const [details, setDetails] = useState({ ...profile });


    // 2.3 Status message

    const [message, setMessage] = useState("");


// ==========================================
// END OF BLOCK 2
// NEXT: BLOCK 3 - EDIT PROFILE FUNCTION
// ==========================================

    function handleEdit() {

        // Existing data temporary state loki vastundi
        setDetails({ ...profile });

        // Editing mode enable chestundi
        setIsEditing(true);

        setMessage("");
    }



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
    // 5. SAVE PROFILE FUNCTION
    // ==========================================

  async  function handleSave(event) {

        // Page refresh prevent chestundi
        event.preventDefault();


        // 5.1 Name validation

        if (!details.name.trim()) {

            setMessage("Please enter your full name.");

            return;
        }


        // 5.2 Mobile number validation

        if (
            details.mobile &&
            !/^\d{10}$/.test(details.mobile)
        ) {

            setMessage("Please enter a valid 10-digit mobile number.");

            return;
        }


      // ==========================================
// 5.3 SAVE PROFILE TO DATABASE
// ==========================================

try {

    // Updated details parent component ki pass chestundi

    const savedProfile = await onSave({

        ...details,

        name: (details.name || "").trim(),

        address: (details.address || "").trim()

    });


    // 5.4 Updated profile state lo store chestundi

    setDetails({ ...savedProfile });


    // 5.5 Editing mode close chestundi

    setIsEditing(false);


    // 5.6 Success message

    setMessage("Profile updated successfully.");

} catch (error) {

    // 5.7 Backend error display chestundi

    setMessage(
        error.message || "Unable to update profile."
    );

}


// ==========================================
// END OF BLOCK 5.3 - 5.7
// ==========================================
    }



    // ==========================================
    // 6. CANCEL EDITING FUNCTION
    // ==========================================

    function handleCancel() {

        // Old profile values restore chestundi
        setDetails({ ...profile });

        setIsEditing(false);

        setMessage("");
    }



    // ==========================================
    // 7. PROFILE AVATAR
    // ==========================================

    // Name first letter access chestundi

    const initial = profile.name
        .charAt(0)
        .toUpperCase() || "C";


    // Editing mode batti data select chestundi

    const displayData = isEditing ? details : profile;



    // ==========================================
    // 8. PROFILE UI
    // ==========================================

    return (

        <main className="profile-container">

            {/* 8.1 Profile heading */}

            <div className="profile-heading">

                <h1>My Account</h1>

                <p>Manage your personal information.</p>

            </div>



            {/* 8.2 Customer information */}

            <section className="profile-card">

                <div className="profile-header">

                    {/* Profile avatar */}

                    <div className="profile-avatar">

                        {initial}

                    </div>


                    {/* Customer name and email */}

                    <div className="profile-identity">

                        <h2>{profile.name}</h2>

                        <p>{profile.email || "Email not added"}</p>

                        <span className="profile-role">
                            Customer Account
                        </span>

                    </div>


                    {/* Edit profile button */}

                    {!isEditing && (

                        <button
                            className="profile-edit-button"
                            onClick={handleEdit}
                        >
                            Edit Profile
                        </button>

                    )}

                </div>



                <hr className="profile-divider" />



                {/* 8.3 Personal details */}

                <form onSubmit={handleSave}>

                    <h3>Personal Information</h3>


                    <div className="profile-fields">

                        {/* Full name */}

                        <label>

                            Full Name

                            <input
                                type="text"
                                name="name"
                                value={displayData.name}
                                onChange={handleChange}
                                readOnly={!isEditing}
                                required
                            />

                        </label>


                        {/* Email address */}

                        <label>

                            Email Address

                            <input
                                type="email"
                                name="email"
                                value={displayData.email}
                                onChange={handleChange}
                                readOnly={!isEditing}
                                placeholder="Enter email address"
                            />

                        </label>


                        {/* Mobile number */}

                        <label>

                            Mobile Number

                            <input
                                type="tel"
                                name="mobile"
                                inputMode="numeric"
                                maxLength={10}
                                value={displayData.mobile}
                                onChange={handleChange}
                                readOnly={!isEditing}
                                placeholder="Enter mobile number"
                            />

                        </label>


                        {/* Gender */}

                        <label>

                            Gender

                            <select
                                name="gender"
                                value={displayData.gender}
                                onChange={handleChange}
                                disabled={!isEditing}
                            >

                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                                <option value="Prefer not to say">
                                    Prefer not to say
                                </option>

                            </select>

                        </label>

                    </div>



                    {/* 8.4 Delivery address */}

                    <div className="profile-address">

                        <h3>Delivery Address</h3>

                        <label htmlFor="profile-address">
                            Saved Address
                        </label>

                        <textarea
                            id="profile-address"
                            name="address"
                            rows="4"
                            placeholder="Enter your delivery address"
                            value={displayData.address}
                            onChange={handleChange}
                            readOnly={!isEditing}
                        />

                    </div>



                    {/* 8.5 Save and cancel buttons */}

                    {isEditing && (

                        <div className="profile-actions">

                            <button
                                type="submit"
                                className="profile-save-button"
                            >
                                Save Changes
                            </button>


                            <button
                                type="button"
                                className="profile-cancel-button"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>

                        </div>

                    )}


                    {/* Status message */}

                    {message && (

                        <p
                            className="profile-message"
                            role="status"
                        >
                            {message}
                        </p>

                    )}

                </form>

            </section>



            {/* ==========================================
    8.6 CUSTOMER ORDER HISTORY
    ========================================== */}

<section className="profile-info-card">

    <h3>My Orders ({orders.length})</h3>


    {/* 8.6.1 Empty order history */}

    {orders.length === 0 ? (

        <p>You have not placed any orders yet.</p>

    ) : (

        <div className="profile-orders">


            {/* 8.6.2 Latest orders first */}

            {[...orders].reverse().map(order => (

                <article
                    className="profile-order-card"
                    key={order.id}
                >


                    {/* 8.6.3 Order header */}

                    <div className="order-header">

                        <div>

                            <strong>

                                Order #{order.id.slice(0, 8)}

                            </strong>

                            <p>

                                {new Date(order.date)
                                    .toLocaleDateString("en-IN")}

                            </p>

                        </div>


                        <span className="order-status">

                            {order.status}

                        </span>

                    </div>


                    <hr className="profile-divider" />


                    {/* 8.6.4 Ordered products */}

                    {order.products.map(item => (

                        <div

                            className="profile-order-product"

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


                            {/* Product name and quantity */}

                            <div>

                                <strong>{item.name}</strong>

                                <p>
                                    Quantity: {item.quantity}
                                </p>

                            </div>


                            {/* Product subtotal */}

                            <span>

                                ${(
                                    item.price * item.quantity
                                ).toFixed(2)}

                            </span>

                        </div>

                    ))}


                    <hr className="profile-divider" />


                    {/* 8.6.5 Payment method */}

                    <p>

                        Payment: {order.paymentMethod}

                    </p>


                    {/* 8.6.6 Order total */}

                    <div className="profile-order-total">

                        <strong>Order Total</strong>

                        <h3>

                            ${order.total.toFixed(2)}

                        </h3>

                    </div>

                </article>

            ))}

        </div>

    )}

</section>

{/* ==========================================
    END OF BLOCK 8.6
    NEXT: BLOCK 8.7 - ACCOUNT SECURITY
    ========================================== */}



            {/* 8.7 Account security */}

            <section className="profile-info-card">

                <h3>Account Security</h3>

                <p>
                    Password management will be available
                    after backend integration.
                </p>

            </section>



            {/* 8.8 Logout */}

            <button
                className="profile-logout-button"
                onClick={onLogout}
            >
                Logout
            </button>

        </main>
    );
}



// ==========================================
// 9. EXPORT COMPONENT
// ==========================================

export default Profile;