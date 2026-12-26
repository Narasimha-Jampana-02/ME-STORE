# ==========================================
# 1. IMPORT REQUIRED MODULES
# ==========================================

from pydantic import (
    BaseModel,
    Field,
    EmailStr,
    ConfigDict
)

from datetime import datetime
from decimal import Decimal
from typing import Literal


# ==========================================
# 2. USER REGISTRATION MODEL
# ==========================================

class UserRegister(BaseModel):

    # 2.1 Username validation
    username: str = Field(min_length=3, max_length=100)

    # 2.2 Email validation
    email: EmailStr

    # 2.3 Password validation
    password: str = Field(min_length=8, max_length=128)


# ==========================================
# 3. USER LOGIN MODEL
# ==========================================

class UserLogin(BaseModel):

    # Username or email receive chestundi
    username: str = Field(min_length=1, max_length=255)

    password: str = Field(min_length=1, max_length=128)


# ==========================================
# 4. USER RESPONSE MODEL
# ==========================================

class UserResponse(BaseModel):

    id: int

    username: str

    email: EmailStr

    role: Literal["admin", "customer"]

    name: str | None = None

    mobile: str | None = None

    gender: str | None = None

    address: str | None = None

    # SQLAlchemy object ni response ga convert chestundi
    model_config = ConfigDict(from_attributes=True)


# ==========================================
# 5. PRODUCT CREATE MODEL
# ==========================================

class ProductCreate(BaseModel):

    # 5.1 Product name
    name: str = Field(min_length=1, max_length=255)

    # 5.2 Product description
    description: str | None = None

    # 5.3 Product category
    category: str = Field(min_length=1, max_length=100)

    # 5.4 Product price
    price: Decimal = Field(
        ge=0,
        max_digits=12,
        decimal_places=2
    )

    # 5.5 Product stock
    stock: int = Field(ge=0)

    # 5.6 Product image URL
    image: str | None = None

    # 5.7 Rating validation
    rating: Decimal | None = Field(
        default=None,
        ge=0,
        le=5,
        max_digits=3,
        decimal_places=2
    )


# ==========================================
# 6. PRODUCT UPDATE MODEL
# ==========================================

class ProductUpdate(ProductCreate):

    # Product form complete details receive chestundi

    pass


# ==========================================
# 7. PRODUCT RESPONSE MODEL
# ==========================================

class ProductResponse(ProductCreate):

    # Database product ID
    id: int

    # Frontend ki JSON numbers return chestundi
    price: float

    rating: float | None = None

    # Product creation date
    created_at: datetime | None = None

    # Database object conversion
    model_config = ConfigDict(from_attributes=True)


# ==========================================
# 8. PROFILE UPDATE MODEL
# ==========================================

class ProfileUpdate(BaseModel):

    # Customer profile details validate chestundi

    name: str | None = Field(
        default=None,
        max_length=100
    )

    mobile: str | None = Field(
        default=None,
        max_length=20
    )

    gender: str | None = Field(
        default=None,
        max_length=30
    )

    address: str | None = Field(
        default=None,
        max_length=1000
    )


# ==========================================
# 9. CART ADD PRODUCT MODEL
# ==========================================

class CartCreate(BaseModel):

    # Product ID receive chestundi
    product_id: int = Field(gt=0)

    # Minimum quantity one
    quantity: int = Field(default=1, gt=0)


# ==========================================
# 10. CART UPDATE MODEL
# ==========================================

class CartUpdate(BaseModel):

    # Updated quantity validate chestundi
    quantity: int = Field(gt=0)


# ==========================================
# 11. CART RESPONSE MODEL
# ==========================================

class CartResponse(ProductResponse):

    # Product details tho quantity return chestundi

    quantity: int

    cart_item_id: int


# ==========================================
# 12. ORDER CREATE MODEL
# ==========================================

class OrderCreate(BaseModel):

    # 12.1 Customer delivery name
    delivery_name: str = Field(
        min_length=1,
        max_length=100
    )

    # 12.2 Mobile number
    mobile: str = Field(
        min_length=7,
        max_length=20
    )

    # 12.3 Delivery address
    address: str = Field(
        min_length=5,
        max_length=1000
    )

    # 12.4 City
    city: str | None = Field(
        default=None,
        max_length=100
    )

    # 12.5 Postal code
    postal_code: str | None = Field(
        default=None,
        max_length=20
    )

    # 12.6 Payment method
    payment_method: str = Field(
        min_length=1,
        max_length=50
    )


# ==========================================
# 13. ORDER ITEM RESPONSE MODEL
# ==========================================

class OrderItemResponse(BaseModel):

    product_id: int | None

    product_name: str

    image: str | None = None

    price: float

    quantity: int

    model_config = ConfigDict(from_attributes=True)


# ==========================================
# 14. ORDER RESPONSE MODEL
# ==========================================

class OrderResponse(BaseModel):

    id: int

    user_id: int

    total: float

    delivery_name: str

    mobile: str

    address: str

    city: str | None = None

    postal_code: str | None = None

    payment_method: str

    status: str

    created_at: datetime

    items: list[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)


# ==========================================
# 15. JWT TOKEN RESPONSE MODEL
# ==========================================

class TokenResponse(BaseModel):

    # Login success ayyaka token return chestundi

    access_token: str

    token_type: str = "bearer"

    user: UserResponse


# ==========================================
# END OF PYDANTIC MODELS
# NEXT: MAIN.PY - FASTAPI SERVER
# ==========================================
# ==========================================
# PASSWORD RECOVERY SCHEMAS
# ==========================================

# 1. Forgot password request

class ForgotPasswordRequest(BaseModel):

    # Registered email validate chestundi

    email: EmailStr


# 2. Reset password request

class ResetPasswordRequest(BaseModel):

    # Reset token validate chestundi

    token: str = Field(
        min_length=32,
        max_length=256
    )

    # New password validate chestundi

    new_password: str = Field(
        min_length=8,
        max_length=128
    )


# 3. Password recovery response

class PasswordRecoveryResponse(BaseModel):

    message: str


# ==========================================
# END OF PASSWORD RECOVERY SCHEMAS
# ==========================================