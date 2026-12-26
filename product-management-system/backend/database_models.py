# ==========================================
# 1. IMPORT REQUIRED MODULES
# ==========================================

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Numeric,
    ForeignKey,
    DateTime,
    CheckConstraint,
    UniqueConstraint,
    func
)

from database import Base, engine


## ==========================================
# 2. USER DATABASE MODEL
# ==========================================

class User(Base):

    __tablename__ = "users"

    # 2.1 Primary key

    id = Column(Integer, primary_key=True)


    # 2.2 Login details

    username = Column(String(100), unique=True, nullable=False)

    email = Column(String(255), unique=True, nullable=False)

    password_hash = Column(String(255), nullable=False)


    # 2.3 User role

    role = Column(String(20), nullable=False, default="customer")


    # 2.4 Profile details

    name = Column(String(100))

    mobile = Column(String(20))

    gender = Column(String(30))

    address = Column(Text)


    # 2.5 Account creation date

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


    # 2.6 JWT token version

    token_version = Column(
        Integer,
        nullable=False,
        default=0,
        server_default="0"
    )


    # 2.7 Valid roles check chestundi

    __table_args__ = (
        CheckConstraint(
            "role IN ('admin', 'customer')"
        ),
    )


# ==========================================
# END OF USER DATABASE MODEL
# ==========================================

# ==========================================
# 3. PRODUCTS TABLE
# ==========================================

class Product(Base):

    __tablename__ = "products"

    # 3.1 Primary key
    id = Column(Integer, primary_key=True)

    # 3.2 Product details
    name = Column(String(255), nullable=False)

    description = Column(Text)

    category = Column(String(100), nullable=False)

    # 3.3 Price and stock
    price = Column(Numeric(12, 2), nullable=False)

    stock = Column(Integer, nullable=False, default=0)

    # 3.4 Image URL store chestundi
    image = Column(Text)

    # 3.5 Product rating
    rating = Column(Numeric(3, 2))

    # 3.6 Product creation date
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # 3.7 Invalid values prevent chestundi
    __table_args__ = (

        CheckConstraint("price >= 0"),

        CheckConstraint("stock >= 0"),

        CheckConstraint("rating >= 0 AND rating <= 5"),

    )


# ==========================================
# 4. CART ITEMS TABLE
# ==========================================

class CartItem(Base):

    __tablename__ = "cart_items"

    # 4.1 Primary key
    id = Column(Integer, primary_key=True)

    # 4.2 Customer reference
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    # 4.3 Product reference
    product_id = Column(
        Integer,
        ForeignKey("products.id", ondelete="CASCADE"),
        nullable=False
    )

    # 4.4 Cart product quantity
    quantity = Column(Integer, nullable=False, default=1)

    # 4.5 Duplicate cart products prevent chestundi
    __table_args__ = (

        UniqueConstraint("user_id", "product_id"),

        CheckConstraint("quantity > 0"),

    )


# ==========================================
# 5. ORDERS TABLE
# ==========================================

class Order(Base):

    __tablename__ = "orders"

    # 5.1 Primary key
    id = Column(Integer, primary_key=True)

    # 5.2 Customer reference
    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    # 5.3 Order total
    total = Column(Numeric(12, 2), nullable=False)

    # 5.4 Delivery details
    delivery_name = Column(String(100), nullable=False)

    mobile = Column(String(20), nullable=False)

    address = Column(Text, nullable=False)

    city = Column(String(100))

    postal_code = Column(String(20))

    # 5.5 Payment method
    payment_method = Column(String(50), nullable=False)

    # 5.6 Order status
    status = Column(String(30), nullable=False, default="placed")

    # 5.7 Order date
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # 5.8 Total validation
    __table_args__ = (
        CheckConstraint("total >= 0"),
    )


# ==========================================
# 6. ORDER ITEMS TABLE
# ==========================================

class OrderItem(Base):

    __tablename__ = "order_items"

    # 6.1 Primary key
    id = Column(Integer, primary_key=True)

    # 6.2 Order reference
    order_id = Column(
        Integer,
        ForeignKey("orders.id", ondelete="CASCADE"),
        nullable=False
    )

    # 6.3 Product reference
    product_id = Column(
        Integer,
        ForeignKey("products.id", ondelete="SET NULL")
    )

    # 6.4 Purchased product details save chestundi
    product_name = Column(String(255), nullable=False)

    image = Column(Text)

    price = Column(Numeric(12, 2), nullable=False)

    quantity = Column(Integer, nullable=False)

    # 6.5 Values validate chestundi
    __table_args__ = (

        CheckConstraint("price >= 0"),

        CheckConstraint("quantity > 0"),

    )


# ==========================================
# 7. CREATE ALL DATABASE TABLES
# ==========================================

if __name__ == "__main__":

    # PostgreSQL lo tables create chestundi

    Base.metadata.create_all(bind=engine)

    print("All database tables created successfully!")


# ==========================================
# END OF DATABASE MODELS
# NEXT: PYDANTIC SCHEMAS
# ==========================================

# ==========================================
# PASSWORD RESET TOKEN MODEL
# ==========================================

class PasswordResetToken(Base):

    __tablename__ = "password_reset_tokens"


    # 1. Primary key

    id = Column(
        Integer,
        primary_key=True
    )


    # 2. Registered user ID

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )


    # 3. Hashed reset token store chestundi

    token_hash = Column(
        String(64),
        unique=True,
        nullable=False
    )


    # 4. Token expiry time

    expires_at = Column(
        DateTime(timezone=True),
        nullable=False
    )


    # 5. Token used time

    used_at = Column(
        DateTime(timezone=True),
        nullable=True
    )


    # 6. Token creation time

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )


# ==========================================
# END OF PASSWORD RESET TOKEN MODEL
# ==========================================