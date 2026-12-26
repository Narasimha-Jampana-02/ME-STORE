# ==========================================
# 1. FASTAPI AND IMAGE IMPORTS
# ==========================================

from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    UploadFile,
    File,
    Request
)

from fastapi.middleware.cors import CORSMiddleware

from fastapi.staticfiles import StaticFiles

# Image processing libraries
from PIL import Image, ImageOps, UnidentifiedImageError

# Image file handling
from pathlib import Path
from uuid import uuid4
from io import BytesIO

# Password recovery router import chestundi

from password_recovery import router as password_recovery_router


# ==========================================
# END OF BLOCK 1
# NEXT: BLOCK 2 - SQLALCHEMY IMPORTS
# ==========================================


# ==========================================
# 2. SQLALCHEMY IMPORTS
# ==========================================

from sqlalchemy.orm import Session

from sqlalchemy import text, select, or_

from sqlalchemy.exc import SQLAlchemyError, IntegrityError


# ==========================================
# 3. PROJECT FILE IMPORTS
# ==========================================

# Database session import
from database import get_db

# SQLAlchemy database models
import database_models

# Pydantic validation models
import models

# Authentication functions

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    require_admin,
    DUMMY_HASH
)
# ==========================================
# 4. CREATE FASTAPI APPLICATION
# ==========================================

app = FastAPI(

    title="Me Store API",

    description="Backend API for Me Store E-commerce",

    version="1.0.0"

)


# ==========================================
# 5. CORS CONFIGURATION
# ==========================================

# React frontend ki backend access istundi

app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


# ==========================================
# 6. ROOT API
# ==========================================

@app.get("/")

def home():

    # Backend running status display chestundi

    return {

        "message": "Welcome to Me Store API",

        "status": "running",

        "version": "1.0.0"

    }


# ==========================================
# 7. DATABASE HEALTH CHECK API
# ==========================================

@app.get("/api/health")

def health_check(db: Session = Depends(get_db)):

    try:

        # Database connection test chestundi

        db.execute(text("SELECT 1"))

        return {

            "status": "success",

            "backend": "running",

            "database": "connected"

        }

    except SQLAlchemyError:

        # Database error handle chestundi

        raise HTTPException(

            status_code=503,

            detail="Database connection failed"

        )


# ==========================================
# 8. GET ALL PRODUCTS API
# ==========================================

@app.get(

    "/api/products",

    response_model=list[models.ProductResponse]

)

def get_products(db: Session = Depends(get_db)):

    # Database nundi products select chestundi

    statement = select(

        database_models.Product

    ).order_by(database_models.Product.id)


    # Query execute chesi products retrieve chestundi

    products = db.scalars(statement).all()


    # Frontend ki products return chestundi

    return products


# ==========================================
# END OF BLOCK 8
# NEXT: BLOCK 9 - GET SINGLE PRODUCT
# ==========================================

# ==========================================
# 9. GET SINGLE PRODUCT API
# ==========================================

@app.get(
    "/api/products/{product_id}",
    response_model=models.ProductResponse
)

def get_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    # 9.1 Product ID tho search chestundi

    product = db.get(
        database_models.Product,
        product_id
    )


    # 9.2 Product exists check chestundi

    if product is None:

        raise HTTPException(

            status_code=404,

            detail="Product not found"

        )


    # 9.3 Product details return chestundi

    return product


# ==========================================
# 10. CREATE PRODUCT API
# ==========================================

# ==========================================
# 10. CREATE PRODUCT API
# ==========================================

@app.post(
    "/api/products",
    response_model=models.ProductResponse,
    status_code=201,
    dependencies=[Depends(require_admin)]
)

def create_product(
    product: models.ProductCreate,
    db: Session = Depends(get_db)
):

    # 10.1 Pydantic data ni database model ga convert

    new_product = database_models.Product(

        **product.model_dump()

    )


    # 10.2 Database session lo product add chestundi

    db.add(new_product)


    # 10.3 Permanent ga database lo save chestundi

    db.commit()


    # 10.4 Latest generated ID retrieve chestundi

    db.refresh(new_product)


    # 10.5 Created product return chestundi

    return new_product


# ==========================================
# 11. UPDATE PRODUCT API
# ==========================================

@app.put(
    "/api/products/{product_id}",
    response_model=models.ProductResponse,
    dependencies=[Depends(require_admin)]
)

def update_product(
    product_id: int,
    product: models.ProductUpdate,
    db: Session = Depends(get_db)
):

    # 11.1 Existing product search chestundi

    existing_product = db.get(

        database_models.Product,

        product_id

    )


    # 11.2 Product exists check chestundi

    if existing_product is None:

        raise HTTPException(

            status_code=404,

            detail="Product not found"

        )


    # 11.3 Updated product details apply chestundi

    for key, value in product.model_dump().items():

        setattr(existing_product, key, value)


    # 11.4 Changes database lo save chestundi

    db.commit()


    # 11.5 Updated details retrieve chestundi

    db.refresh(existing_product)


    # 11.6 Updated product return chestundi

    return existing_product


# ==========================================
# 12. DELETE PRODUCT API
# ==========================================

@app.delete(
    "/api/products/{product_id}",
    dependencies=[Depends(require_admin)]
)

def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    # 12.1 Product search chestundi

    existing_product = db.get(

        database_models.Product,

        product_id

    )


    # 12.2 Product exists check chestundi

    if existing_product is None:

        raise HTTPException(

            status_code=404,

            detail="Product not found"

        )


    # 12.3 Database session nundi product delete

    db.delete(existing_product)


    # 12.4 Permanent ga database nundi remove

    db.commit()


    # 12.5 Success message return chestundi

    return {

        "message": "Product deleted successfully",

        "product_id": product_id

    }


# ==========================================
# END OF BLOCK 12
# NEXT: BLOCK 13 - IMAGE UPLOAD
# ==========================================



# ==========================================
# 13. PRODUCT IMAGE UPLOAD
# ==========================================

# ==========================================
# 13.1 CREATE UPLOADS DIRECTORY
# ==========================================

UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

# Folder lekapothe automatically create chestundi

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


# ==========================================
# 13.2 CONFIGURE STATIC FILES
# ==========================================

# Browser nundi images access cheyadaniki

app.mount(

    "/uploads",

    StaticFiles(directory=UPLOAD_DIR),

    name="uploads"

)


# ==========================================
# 13.3 IMAGE CONFIGURATION
# ==========================================

# Maximum upload size 2 MB

MAX_IMAGE_SIZE = 2 * 1024 * 1024

# Allowed image formats

ALLOWED_FORMATS = ["JPEG", "PNG", "WEBP"]


# ==========================================
# 13.4 IMAGE UPLOAD API
# ==========================================

# ==========================================
# 13.4 IMAGE UPLOAD API
# ==========================================

@app.post(
    "/api/upload-image",
    status_code=201,
    dependencies=[Depends(require_admin)]
)

def upload_image(

    request: Request,

    file: UploadFile = File(...)

):

    # 13.4.1 Image content read chestundi

    try:

        content = file.file.read(MAX_IMAGE_SIZE + 1)

    finally:

        file.file.close()


    # 13.4.2 Image size validation

    if len(content) > MAX_IMAGE_SIZE:

        raise HTTPException(

            status_code=413,

            detail="Image size must be less than or equal to 2 MB"

        )


    # 13.4.3 Image validation and processing

    try:

        with Image.open(

            BytesIO(content),

            formats=ALLOWED_FORMATS

        ) as image:

            # Image dimensions check chestundi

            if image.width > 4096 or image.height > 4096:

                raise HTTPException(

                    status_code=413,

                    detail="Image dimensions are too large"

                )


            # Image orientation correct chestundi

            image = ImageOps.exif_transpose(image)


            # Image format convert chestundi

            image = image.convert("RGBA")


            # Unnecessary metadata remove chestundi

            clean_image = Image.new("RGBA", image.size)

            clean_image.paste(image)


            # WEBP format lo image prepare chestundi

            output = BytesIO()

            clean_image.save(

                output,

                format="WEBP",

                quality=85

            )


    except (UnidentifiedImageError, OSError, ValueError,
            Image.DecompressionBombError):

        raise HTTPException(

            status_code=400,

            detail="Please upload a valid JPG, PNG or WEBP image"

        )


    # 13.4.4 Unique filename generate chestundi

    filename = f"{uuid4().hex}.webp"


    # 13.4.5 Image save location

    file_path = UPLOAD_DIR / filename


    # 13.4.6 Image file save chestundi

    file_path.write_bytes(output.getvalue())


    # 13.4.7 Image URL create chestundi

    image_url = str(

        request.url_for("uploads", path=filename)

    )


    # 13.4.8 Response return chestundi

    return {

        "message": "Image uploaded successfully",

        "filename": filename,

        "image": image_url

    }


# ==========================================
# END OF BLOCK 13
# NEXT: BLOCK 14 - AUTHENTICATION
# ==========================================


# ==========================================
# 14. USER AUTHENTICATION APIs
# ==========================================

# ==========================================
# 14.1 USER REGISTRATION
# ==========================================

@app.post(

    "/api/auth/register",

    response_model=models.UserResponse,

    status_code=201

)

def register_user(

    user: models.UserRegister,

    db: Session = Depends(get_db)

):

    # 14.1.1 Username and email normalize chestundi

    username = user.username.strip().lower()

    email = str(user.email).strip().lower()


    # 14.1.2 Username validation

    if len(username) < 3 or not username.isalnum():

        raise HTTPException(

            status_code=400,

            detail="Username must contain letters or numbers"

        )


    # 14.1.3 Existing user check

    existing_user = db.scalar(

        select(database_models.User).where(

            or_(

                database_models.User.username == username,

                database_models.User.email == email

            )

        )

    )


    if existing_user:

        raise HTTPException(

            status_code=409,

            detail="Username or email already exists"

        )


    # 14.1.4 New customer create chestundi

    new_user = database_models.User(

        username=username,

        email=email,

        password_hash=hash_password(user.password),

        role="customer",

        name=username

    )


    # 14.1.5 Database lo save chestundi

    db.add(new_user)

    try:

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(

            status_code=409,

            detail="Username or email already exists"

        )

    db.refresh(new_user)


    # 14.1.6 User details return chestundi

    return new_user


# ==========================================
# 14.2 USER LOGIN
# ==========================================

@app.post(

    "/api/auth/login",

    response_model=models.TokenResponse

)

def login_user(

    login: models.UserLogin,

    db: Session = Depends(get_db)

):

    # 14.2.1 Login username or email

    identifier = login.username.strip().lower()


    # 14.2.2 Database nundi user search chestundi

    user = db.scalar(

        select(database_models.User).where(

            or_(

                database_models.User.username == identifier,

                database_models.User.email == identifier

            )

        )

    )


    # 14.2.3 Password verify chestundi

    stored_hash = user.password_hash if user else DUMMY_HASH

    valid_password = verify_password(

        login.password,

        stored_hash

    )


    # 14.2.4 Invalid login details

    if not user or not valid_password:

        raise HTTPException(

            status_code=401,

            detail="Invalid username or password"

        )


    # 14.2.5 JWT token generate chestundi

    access_token = create_access_token(user.id, user.token_version)


    # 14.2.6 Login response return chestundi

    return {

        "access_token": access_token,

        "token_type": "bearer",

        "user": user

    }


# ==========================================
# 14.3 GET CURRENT LOGGED-IN USER
# ==========================================

@app.get(

    "/api/auth/me",

    response_model=models.UserResponse

)

def get_logged_in_user(

    current_user: database_models.User = Depends(get_current_user)

):

    # Logged-in user details return chestundi

    return current_user


# ==========================================
# END OF BLOCK 14
# NEXT: BLOCK 15 - PROFILE MANAGEMENT
# ==========================================


# ==========================================
# 15. PROFILE MANAGEMENT APIs
# ==========================================

# ==========================================
# 15.1 GET USER PROFILE
# ==========================================

@app.get(

    "/api/profile",

    response_model=models.UserResponse

)

def get_profile(

    current_user: database_models.User = Depends(get_current_user)

):

    # JWT token nundi logged-in user retrieve chestundi

    return current_user


# ==========================================
# 15.2 UPDATE USER PROFILE
# ==========================================

@app.patch(

    "/api/profile",

    response_model=models.UserResponse

)

def update_profile(

    profile: models.ProfileUpdate,

    current_user: database_models.User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    # ======================================
    # 15.2.1 GET UPDATED PROFILE DETAILS
    # ======================================

    updated_details = profile.model_dump(

        exclude_unset=True

    )


    # ======================================
    # 15.2.2 APPLY PROFILE CHANGES
    # ======================================

    for key, value in updated_details.items():

        # User profile fields update chestundi

        setattr(current_user, key, value)


    # ======================================
    # 15.2.3 SAVE DATABASE CHANGES
    # ======================================

    try:

        db.commit()

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(

            status_code=500,

            detail="Unable to update profile"

        )


    # ======================================
    # 15.2.4 RETRIEVE UPDATED PROFILE
    # ======================================

    db.refresh(current_user)


    # ======================================
    # 15.2.5 RETURN UPDATED DETAILS
    # ======================================

    return current_user


# ==========================================
# END OF BLOCK 15
# NEXT: BLOCK 16 - SHOPPING CART APIs
# ==========================================

# ==========================================
# 16. SHOPPING CART APIs
# ==========================================

# 16.1 Short model references

CartItem = database_models.CartItem
Product = database_models.Product
User = database_models.User


# ==========================================
# 16.2 CART HELPER FUNCTIONS
# ==========================================

def lock_cart(db, user_id):

    # Simultaneous cart updates control chestundi

    db.execute(

        select(User.id)
        .where(User.id == user_id)
        .with_for_update()

    ).scalar_one()


def find_cart_item(db, user_id, product_id):

    # Customer cart lo product search chestundi

    return db.scalar(

        select(CartItem).where(

            CartItem.user_id == user_id,

            CartItem.product_id == product_id

        )

    )


def cart_response(item, product):

    # Product data and quantity combine chestundi

    return {

        **models.ProductResponse.model_validate(
            product
        ).model_dump(),

        "cart_item_id": item.id,

        "quantity": item.quantity

    }


# ==========================================
# 16.3 GET ALL CART PRODUCTS
# ==========================================

@app.get(

    "/api/cart",

    response_model=list[models.CartResponse]

)

def get_cart(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    # Customer cart and product tables join chestundi

    rows = db.execute(

        select(CartItem, Product)

        .join(Product, CartItem.product_id == Product.id)

        .where(CartItem.user_id == current_user.id)

        .order_by(CartItem.id)

    ).all()


    # Cart products return chestundi

    return [

        cart_response(item, product)

        for item, product in rows

    ]


# ==========================================
# 16.4 ADD PRODUCT TO CART
# ==========================================

@app.post(

    "/api/cart",

    response_model=models.CartResponse

)

def add_to_cart(

    data: models.CartCreate,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    lock_cart(db, current_user.id)


    # 16.4.1 Product exists check

    product = db.scalar(

        select(Product)

        .where(Product.id == data.product_id)

        .with_for_update()

    )


    if product is None:

        raise HTTPException(

            status_code=404,

            detail="Product not found"

        )


    # 16.4.2 Existing cart item search

    existing_item = find_cart_item(

        db,

        current_user.id,

        data.product_id

    )


    # 16.4.3 Total quantity calculate chestundi

    total_quantity = data.quantity

    if existing_item:

        total_quantity += existing_item.quantity


    # 16.4.4 Stock validation

    if total_quantity > product.stock:

        raise HTTPException(

            status_code=400,

            detail="Insufficient stock"

        )


    # 16.4.5 Quantity update or new item create

    if existing_item:

        existing_item.quantity = total_quantity

        item = existing_item

    else:

        item = CartItem(

            user_id=current_user.id,

            product_id=data.product_id,

            quantity=data.quantity

        )

        db.add(item)


    # 16.4.6 Save cart changes

    db.flush()

    result = cart_response(item, product)

    db.commit()

    return result


# ==========================================
# 16.5 UPDATE CART QUANTITY
# ==========================================

@app.patch(

    "/api/cart/{product_id}",

    response_model=models.CartResponse

)

def update_cart_quantity(

    product_id: int,

    data: models.CartUpdate,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    lock_cart(db, current_user.id)


    # 16.5.1 Product retrieve chestundi

    product = db.scalar(

        select(Product)

        .where(Product.id == product_id)

        .with_for_update()

    )


    # 16.5.2 Cart item search chestundi

    item = find_cart_item(

        db,

        current_user.id,

        product_id

    )


    if item is None or product is None:

        raise HTTPException(

            status_code=404,

            detail="Cart item not found"

        )


    # 16.5.3 Stock validation

    if data.quantity > product.stock:

        raise HTTPException(

            status_code=400,

            detail="Insufficient stock"

        )


    # 16.5.4 Quantity update chestundi

    item.quantity = data.quantity


    # 16.5.5 Database changes save chestundi

    result = cart_response(item, product)

    db.commit()

    return result


# ==========================================
# 16.6 REMOVE PRODUCT FROM CART
# ==========================================

@app.delete("/api/cart/{product_id}")

def remove_cart_item(

    product_id: int,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    lock_cart(db, current_user.id)


    # Selected cart item search chestundi

    item = find_cart_item(

        db,

        current_user.id,

        product_id

    )


    if item is None:

        raise HTTPException(

            status_code=404,

            detail="Cart item not found"

        )


    # Cart nundi product remove chestundi

    db.delete(item)

    db.commit()


    return {

        "message": "Product removed from cart"

    }


# ==========================================
# 16.7 CLEAR ENTIRE CART
# ==========================================

@app.delete("/api/cart")

def clear_cart(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    lock_cart(db, current_user.id)


    # Customer cart items retrieve chestundi

    items = db.scalars(

        select(CartItem).where(

            CartItem.user_id == current_user.id

        )

    ).all()


    # All cart items remove chestundi

    for item in items:

        db.delete(item)


    db.commit()


    return {

        "message": "Cart cleared successfully"

    }


# ==========================================
# END OF BLOCK 16
# NEXT: BLOCK 17 - ORDER AND DELIVERY APIs
# ==========================================
# ==========================================
# 17. ORDER AND DELIVERY APIs
# ==========================================

Order = database_models.Order
OrderItem = database_models.OrderItem


# ==========================================
# 17.1 ORDER RESPONSE HELPER
# ==========================================

def order_response(db, order):

    # Order products retrieve chestundi

    items = db.scalars(

        select(OrderItem).where(

            OrderItem.order_id == order.id

        ).order_by(OrderItem.id)

    ).all()


    # Order details return chestundi

    return {

        "id": order.id,

        "user_id": order.user_id,

        "total": order.total,

        "delivery_name": order.delivery_name,

        "mobile": order.mobile,

        "address": order.address,

        "city": order.city,

        "postal_code": order.postal_code,

        "payment_method": order.payment_method,

        "status": order.status,

        "created_at": order.created_at,

        "items": [

            models.OrderItemResponse.model_validate(item)

            for item in items

        ]

    }


# ==========================================
# 17.2 PLACE ORDER API
# ==========================================

@app.post(

    "/api/orders",

    response_model=models.OrderResponse,

    status_code=201

)

def place_order(

    data: models.OrderCreate,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    try:

        # ==================================
        # 17.2.1 LOCK CUSTOMER CART
        # ==================================

        lock_cart(db, current_user.id)


        # ==================================
        # 17.2.2 RETRIEVE CART PRODUCTS
        # ==================================

        cart_items = db.scalars(

            select(CartItem).where(

                CartItem.user_id == current_user.id

            )

        ).all()


        # Empty cart validation

        if not cart_items:

            raise HTTPException(

                status_code=400,

                detail="Your cart is empty"

            )


        # ==================================
        # 17.2.3 LOCK AVAILABLE PRODUCTS
        # ==================================

        product_ids = [

            item.product_id

            for item in cart_items

        ]


        products = db.scalars(

            select(Product)

            .where(Product.id.in_(product_ids))

            .order_by(Product.id)

            .with_for_update()

        ).all()


        product_map = {

            product.id: product

            for product in products

        }


        # ==================================
        # 17.2.4 VALIDATE STOCK AND TOTAL
        # ==================================

        total = 0

        for item in cart_items:

            product = product_map.get(item.product_id)


            if product is None:

                raise HTTPException(

                    status_code=404,

                    detail="Product no longer available"

                )


            if item.quantity > product.stock:

                raise HTTPException(

                    status_code=400,

                    detail=f"Insufficient stock for {product.name}"

                )


            # Database price tho total calculate chestundi

            total += product.price * item.quantity


        # ==================================
        # 17.2.5 VALIDATE PAYMENT METHOD
        # ==================================

        payment_methods = {

            "cod": "Cash on Delivery",

            "cash on delivery": "Cash on Delivery",

            "upi": "UPI (Demo)",

            "card": "Card (Demo)"

        }


        payment_method = payment_methods.get(

            data.payment_method.strip().lower()

        )


        if payment_method is None:

            raise HTTPException(

                status_code=400,

                detail="Invalid payment method"

            )


        # ==================================
        # 17.2.6 CREATE NEW ORDER
        # ==================================

        new_order = Order(

            user_id=current_user.id,

            total=total,

            delivery_name=data.delivery_name,

            mobile=data.mobile,

            address=data.address,

            city=data.city,

            postal_code=data.postal_code,

            payment_method=payment_method,

            status="placed"

        )


        db.add(new_order)

        # Commit cheyakunda order ID generate chestundi

        db.flush()


        # ==================================
        # 17.2.7 CREATE ORDER ITEMS
        # ==================================

        for item in cart_items:

            product = product_map[item.product_id]


            order_item = OrderItem(

                order_id=new_order.id,

                product_id=product.id,

                product_name=product.name,

                image=product.image,

                price=product.price,

                quantity=item.quantity

            )


            db.add(order_item)


            # ==============================
            # 17.2.8 REDUCE PRODUCT STOCK
            # ==============================

            product.stock -= item.quantity


            # ==============================
            # 17.2.9 REMOVE CART ITEM
            # ==============================

            db.delete(item)


        # ==================================
        # 17.2.10 SAVE COMPLETE ORDER
        # ==================================

        db.flush()

        db.refresh(new_order)

        result = order_response(db, new_order)

        db.commit()


        # ==================================
        # 17.2.11 RETURN ORDER DETAILS
        # ==================================

        return result


    except HTTPException:

        db.rollback()

        raise


    except SQLAlchemyError:

        # Error vasthe all changes cancel chestundi

        db.rollback()

        raise HTTPException(

            status_code=500,

            detail="Unable to place order"

        )


# ==========================================
# 17.3 GET CUSTOMER ORDER HISTORY
# ==========================================

@app.get(

    "/api/orders",

    response_model=list[models.OrderResponse]

)

def get_orders(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    # Customer orders retrieve chestundi

    orders = db.scalars(

        select(Order)

        .where(Order.user_id == current_user.id)

        .order_by(Order.created_at.desc())

    ).all()


    return [

        order_response(db, order)

        for order in orders

    ]


# ==========================================
# 17.4 GET SINGLE ORDER DETAILS
# ==========================================

@app.get(

    "/api/orders/{order_id}",

    response_model=models.OrderResponse

)

def get_order(

    order_id: int,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    # Logged-in customer order search chestundi

    order = db.scalar(

        select(Order).where(

            Order.id == order_id,

            Order.user_id == current_user.id

        )

    )


    if order is None:

        raise HTTPException(

            status_code=404,

            detail="Order not found"

        )


    return order_response(db, order)


# ==========================================
# END OF BLOCK 17
# NEXT: BLOCK 18 - PRODUCT DATASET IMPORT
# ==========================================

# ==========================================
# 18. PASSWORD RECOVERY APIs
# ==========================================

# Forgot and reset password APIs register chestundi

app.include_router(password_recovery_router)


# ==========================================
# END OF BLOCK 18
# ==========================================