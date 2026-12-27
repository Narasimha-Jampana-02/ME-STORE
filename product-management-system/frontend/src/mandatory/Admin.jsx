// ==========================================
// 1. IMPORTS
// ==========================================

import { useState, useRef } from "react";
import "./Admin.css";
import SearchBar from "../components/SearchBar";
import { STORE_NAME } from "../config/store";


// ==========================================
// 2. INITIAL PRODUCT VALUES
// ==========================================

const emptyProduct = {
    name: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    image: ""
};


// ==========================================
// 3. ADMIN COMPONENT
// ==========================================

function Admin({
    username,
    products,
    onAdd,
    onUpdate,
    onDelete,
    onSeedProducts,
    onLogout
}) {

    // 3.1 Product form state
    const [product, setProduct] = useState(emptyProduct);

    // 3.2 Editing product ID
    const [editId, setEditId] = useState(null);

    // 3.3 Status message
    const [message, setMessage] = useState("");

    // 3.4 Image loading state
    const [imageLoading, setImageLoading] = useState(false);

    // 3.5 Latest image request track chestundi
    const imageRequest = useRef(0);

    // 3.6 Search product value store chestundi
    const [search, setSearch] = useState("");

    // API request status store chestundi
    const [isSubmitting, setIsSubmitting] = useState(false);


    // ==========================================
    // 4. FORM INPUT HANDLER
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        // Particular input value update chestundi
        setProduct(prev => ({
            ...prev,
            [name]: value
        }));
    }


    // ==========================================
    // 5. IMAGE UPLOAD HANDLER
    // ==========================================

    function handleImageUpload(event) {

        // 5.1 Selected image access chestundi
        const file = event.target.files[0];

        // Same file malli select cheyadaniki
        event.target.value = "";

        if (!file) return;


        // 5.2 Previous image request cancel chestundi

        const requestId = ++imageRequest.current;

        setImageLoading(false);


        // 5.3 Allowed image formats

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];


        // 5.4 Image format validation

        if (!allowedTypes.includes(file.type)) {

            setMessage("Only JPG, PNG and WEBP images are allowed.");

            return;
        }


        // 5.5 Image size validation

        if (file.size > 2 * 1024 * 1024) {

            setMessage("Image size must be less than 2 MB.");

            return;
        }


        // 5.6 FileReader object create chestundi

        const reader = new FileReader();

        setImageLoading(true);
        setMessage("");


        // 5.7 Image read complete ayinappudu

        reader.onload = () => {

            // Old image request ignore chestundi
            if (requestId !== imageRequest.current) return;

            // Image data state lo store chestundi
            setProduct(prev => ({
                ...prev,
                image: reader.result
            }));

            setImageLoading(false);
        };


        // 5.8 Image reading error

        reader.onerror = () => {

            if (requestId !== imageRequest.current) return;

            setMessage("Unable to read the image.");
            setImageLoading(false);
        };


        // 5.9 Image ni Data URL loki convert chestundi

        reader.readAsDataURL(file);
    }


    // ==========================================
    // 6. REMOVE SELECTED IMAGE
    // ==========================================

    function removeImage() {

        // Pending image request ignore chestundi
        imageRequest.current++;

        // Image remove chestundi
        setProduct(prev => ({
            ...prev,
            image: ""
        }));

        setImageLoading(false);
    }


    // ==========================================
    // 7. RESET FORM
    // ==========================================

    function resetForm() {

        // Old image data read avvakunda
        imageRequest.current++;

        // Form values clear chestundi
        setProduct(emptyProduct);
        setEditId(null);
        setImageLoading(false);
    }

// ==========================================
// 8. ADD AND UPDATE PRODUCT
// ==========================================

async function handleSubmit(event) {

    // Page refresh prevent chestundi

    event.preventDefault();


    // 8.1 Duplicate submission prevent chestundi

    if (isSubmitting) return;


    // 8.2 Image loading check

    if (imageLoading) {

        setMessage("Please wait for the image to load.");

        return;
    }


    // 8.3 String values number loki convert

    const price = Number(product.price);

    const stock = Number(product.stock);


    // 8.4 Product details validation

    if (
        !product.name.trim() ||
        !product.description.trim() ||
        !product.category.trim() ||
        product.price === "" ||
        product.stock === "" ||
        !Number.isFinite(price) ||
        !Number.isInteger(stock) ||
        price < 0 ||
        stock < 0
    ) {

        setMessage("Please enter valid product details.");

        return;
    }


    // 8.5 Product image validation

    if (!product.image) {

        setMessage("Please upload a product image.");

        return;
    }


    // 8.6 Final product object

    const productData = {

        name: product.name.trim(),

        description: product.description.trim(),

        category: product.category.trim().toLowerCase(),

        price: price,

        stock: stock,

        image: product.image

    };


    // 8.7 Loading status start chestundi

    setIsSubmitting(true);

    setMessage("");


    // ==========================================
    // 8.8 BACKEND API REQUEST
    // ==========================================

    try {

        // Existing product update chestundi

        if (editId !== null) {

            await onUpdate(editId, productData);

            resetForm();

            setMessage("Product updated successfully.");

        } else {

            // New product database lo insert chestundi

            await onAdd(productData);

            resetForm();

            setMessage("Product added successfully.");

        }

    } catch (error) {

        // 8.9 Backend error display chestundi

        setMessage(

            error.message || "Unable to save product."

        );

    } finally {

        // 8.10 Loading status stop chestundi

        setIsSubmitting(false);

    }
}


// ==========================================
// END OF BLOCK 8
// ==========================================

    // ==========================================
    // 9. EDIT PRODUCT
    // ==========================================

    function handleEdit(item) {

        // Previous image request ignore chestundi
        imageRequest.current++;

        setImageLoading(false);


        // Existing data form loki load chestundi

        setProduct({

            name: item.name,

            description: item.description,

            category: item.category || "",

            price: String(item.price),

            stock: String(item.stock),

            image: item.image || ""

        });

        // Editing product ID

        setEditId(item.id);

        setMessage("");
    }


// ==========================================
// 10. DELETE PRODUCT
// ==========================================

async function handleDelete(item) {

    // 10.1 Duplicate request prevent chestundi

    if (isSubmitting) return;


    // 10.2 User confirmation

    const confirmed = window.confirm(
        `Delete ${item.name}?`
    );

    if (!confirmed) return;


    // 10.3 Loading status start

    setIsSubmitting(true);

    setMessage("");


    try {

        // 10.4 Database nundi product delete chestundi

        await onDelete(item.id);


        // 10.5 Editing product delete ayithe form clear

        if (editId === item.id) {

            resetForm();

        }


        // 10.6 Success message

        setMessage("Product deleted successfully.");

    } catch (error) {

        // 10.7 API error display chestundi

        setMessage(
            error.message || "Unable to delete product."
        );

    } finally {

        // 10.8 Loading status stop

        setIsSubmitting(false);

    }
}


// ==========================================
// END OF BLOCK 10
// ==========================================


    // ==========================================
    // 11. STORE STATISTICS
    // ==========================================

    // 11.1 Total stock calculation

    const totalStock = products.reduce(
        (total, item) => total + item.stock,
        0
    );


    // 11.2 Out of stock products count

    const outOfStock = products.filter(
        item => item.stock === 0
    ).length;

   // 11.3 Real-time product filtering

const searchedProducts = products.filter(item =>

    item.name.toLowerCase().includes(
        search.trim().toLowerCase()
    )
);


    // ==========================================
    // 12. ADMIN UI
    // ==========================================

    return (

        <div className="admin-container">

            {/* 12.1 Admin header */}

            <header className="admin-header">

                <h2>{STORE_NAME.toUpperCase()} | ADMIN</h2>

                <div className="admin-user">

                    <span>{username}</span>

                    {onSeedProducts && (
                        <button
                            className="admin-primary"
                            type="button"
                            disabled={isSubmitting}
                            onClick={async () => {
                                setIsSubmitting(true);
                                try {
                                    const res = await onSeedProducts();
                                    setMessage(
                                        res.added > 0
                                            ? `Loaded ${res.added} sample products into Firestore!`
                                            : "Sample products are already loaded."
                                    );
                                } catch (err) {
                                    setMessage(err.message || "Failed to load sample products.");
                                } finally {
                                    setIsSubmitting(false);
                                }
                            }}
                        >
                            Load Sample Products
                        </button>
                    )}

                    <button
                        className="admin-logout"
                        onClick={onLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            <main className="admin-content">

                <h1>Product Management</h1>


                {/* 12.2 Store statistics */}

                <div className="admin-stats">

                    <div className="admin-stat">

                        <p>Total Products</p>

                        <h2>{products.length}</h2>

                    </div>


                    <div className="admin-stat">

                        <p>Total Stock</p>

                        <h2>{totalStock}</h2>

                    </div>


                    <div className="admin-stat">

                        <p>Out of Stock</p>

                        <h2>{outOfStock}</h2>

                    </div>

                </div>
{/* ==========================================
    12.2.1 LIVE PRODUCT SEARCH
    ========================================== */}

<div className="admin-search-section">

    <h3>Search Existing Products</h3>

    {/* 1. Reusable SearchBar component */}

    <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Enter product name..."
    />


    {/* 2. Live search results */}

    {search.trim() && (

        <div className="admin-search-results">

            {searchedProducts.length > 0 ? (

                searchedProducts.map(item => (

                    <div
                        className="admin-search-item"
                        key={item.id}
                    >

                        {/* 2.1 Product image */}

                        {item.image && (

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                        )}


                        {/* 2.2 Product details */}

                        <div>

                            <strong>{item.name}</strong>

                            <p>
                                Price: ${item.price.toFixed(2)}
                            </p>

                            <p>Stock: {item.stock}</p>

                        </div>


                        {/* 2.3 Edit product button */}

                        <button
                            type="button"
                            className="admin-edit"
                            onClick={() => handleEdit(item)}
                        >
                            Edit
                        </button>

                    </div>

                ))

            ) : (

                <p className="admin-no-match">
                    Product not found.
                </p>

            )}

        </div>

    )}

</div>

{/* ==========================================
    END OF BLOCK 12.2.1
    NEXT: BLOCK 12.3 - PRODUCT FORM
    ========================================== */}

{/* NEXT: BLOCK 12.3 - PRODUCT FORM */}
                {/* 12.3 Product form */}

                <form
                    className="admin-form"
                    onSubmit={handleSubmit}
                >

                    <h2>

                        {editId !== null
                            ? "Update Product"
                            : "Add New Product"}

                    </h2>


                    {/* 12.4 Product details */}

                    <div className="admin-fields">

                        {/* Product name */}

                        <label>

                            Product Name

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter product name"
                                value={product.name}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Product description */}

                        <label>

                            Description

                            <input
                                type="text"
                                name="description"
                                placeholder="Enter description"
                                value={product.description}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Product category */}

                        <label>

                            Category

                            <input
                                type="text"
                                name="category"
                                placeholder="Enter category"
                                value={product.category}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Product price */}

                        <label>

                            Price ($)

                            <input
                                type="number"
                                name="price"
                                min="0"
                                step="0.01"
                                placeholder="Enter price"
                                value={product.price}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Product stock */}

                        <label>

                            Stock

                            <input
                                type="number"
                                name="stock"
                                min="0"
                                step="1"
                                placeholder="Enter available stock"
                                value={product.stock}
                                onChange={handleChange}
                                required
                            />

                        </label>

                    </div>


                    {/* ==================================
                        12.5 PRODUCT IMAGE UPLOAD
                        ================================== */}

                    <div className="admin-image-section">

                        <h3>Product Image *</h3>


                        {/* Image upload input */}

                        <label className="image-upload-box">

                            <span>Upload Product Image</span>

                            <small>
                                JPG, PNG or WEBP · Max 2 MB
                            </small>

                            <input
                                type="file"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageUpload}
                            />

                        </label>


                        {/* Image loading message */}

                        {imageLoading && (

                            <p>Loading image...</p>

                        )}


                        {/* Image preview */}

                        {product.image && (

                            <div className="image-preview">

                                <img
                                    src={product.image}
                                    alt="Product preview"
                                />

                                <button
                                    type="button"
                                    className="admin-delete"
                                    onClick={removeImage}
                                >
                                    Remove Image
                                </button>

                            </div>

                        )}

                    </div>


                   {/* ==========================================
    12.6 ADD OR UPDATE PRODUCT BUTTON
    ========================================== */}

<button

    type="submit"

    className="admin-submit"

    disabled={isSubmitting || imageLoading}

>

    {isSubmitting

        ? "Saving Product..."

        : editId !== null

            ? "Update Product"

            : "Add Product"

    }

</button>

{/* END OF BLOCK 12.6 */}


                    {/* 12.7 Cancel editing */}

                    {editId !== null && (

                        <button
                            type="button"
                            className="admin-cancel"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>

                    )}


                    {/* 12.8 Status message */}

                    {message && (

                        <p
                            className="admin-message"
                            role="status"
                        >
                            {message}
                        </p>

                    )}

                </form>


                {/* 12.9 Product table */}

                <h2>Store Products</h2>

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>

                            </tr>

                        </thead>


                        <tbody>

                            {products.map(item => (

                                <tr key={item.id}>

                                    <td>{item.id}</td>


                                    {/* Product image */}

                                    <td>

                                        {item.image ? (

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="admin-product-image"
                                                loading="lazy"
                                            />

                                        ) : (

                                            <span>No image</span>

                                        )}

                                    </td>


                                    {/* Other product details */}

                                    <td>{item.name}</td>

                                    <td>{item.category}</td>

                                    <td>
                                        ${item.price.toFixed(2)}
                                    </td>

                                    <td>{item.stock}</td>


                                    {/* Edit and delete actions */}

                                    <td>

                                        <div className="admin-actions">

                                            <button
                                                className="admin-edit"
                                                onClick={() =>
                                                    handleEdit(item)
                                                }
                                            >
                                                Edit
                                            </button>


                                            <button
                                                className="admin-delete"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}


                            {/* Empty product table */}

                            {products.length === 0 && (

                                <tr>

                                    <td colSpan="7">
                                        No products available.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </main>

        </div>
    );
}


// ==========================================
// 13. EXPORT COMPONENT
// ==========================================

export default Admin;