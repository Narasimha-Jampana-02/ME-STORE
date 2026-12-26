# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

import json

from pathlib import Path

from decimal import Decimal

from sqlalchemy import select

from database import SessionLocal

from database_models import Product

from models import ProductCreate


# ==========================================
# 2. LOCAL DATASET FILE
# ==========================================

# Local JSON file path access chestundi

DATASET_FILE = Path(__file__).resolve().parent / "products.json"


# ==========================================
# 3. IMPORT PRODUCTS FUNCTION
# ==========================================

def seed_products():

    # 3.1 Database session create chestundi

    db = SessionLocal()

    inserted = 0

    skipped = 0

    try:

        # ==================================
        # 3.2 READ LOCAL PRODUCT DATASET
        # ==================================

        with open(DATASET_FILE, "r", encoding="utf-8") as file:

            data = json.load(

                file,

                parse_float=Decimal

            )


        # JSON array or object format handle chestundi

        products = data if isinstance(data, list) else data["products"]


        # Total products display chestundi

        print("Products received:", len(products))


        # ==================================
        # 3.3 CHECK EXISTING PRODUCTS
        # ==================================

        existing_products = set(

            db.execute(

                select(Product.name, Product.category)

            ).all()

        )


        # ==================================
        # 3.4 LOOP THROUGH DATASET
        # ==================================

        for item in products:

            key = (item["title"], item["category"])


            # Duplicate products skip chestundi

            if key in existing_products:

                skipped += 1

                continue


            # ==============================
            # 3.5 VALIDATE PRODUCT DETAILS
            # ==============================

            product_data = ProductCreate(

                name=item["title"],

                description=item["description"],

                category=item["category"],

                price=item["price"],

                stock=item["stock"],

                image=item["thumbnail"],

                rating=item.get("rating")

            )


            # ==============================
            # 3.6 CREATE DATABASE PRODUCT
            # ==============================

            new_product = Product(

                **product_data.model_dump()

            )


            # Database session lo product add chestundi

            db.add(new_product)


            # Duplicate check list update chestundi

            existing_products.add(key)


            # Inserted products count increase

            inserted += 1


        # ==================================
        # 3.7 SAVE ALL PRODUCTS
        # ==================================

        db.commit()


        # ==================================
        # 3.8 SUCCESS MESSAGE
        # ==================================

        print("Dataset imported successfully!")

        print("Products inserted:", inserted)

        print("Products skipped:", skipped)


    # ======================================
    # 3.9 ERROR HANDLING
    # ======================================

    except Exception as error:

        db.rollback()

        print("Dataset import failed:", error)


    # ======================================
    # 3.10 CLOSE DATABASE SESSION
    # ======================================

    finally:

        db.close()


# ==========================================
# 4. EXECUTE DATASET IMPORT
# ==========================================

if __name__ == "__main__":

    seed_products()


# ==========================================
# END OF DATASET IMPORT
# NEXT: FRONTEND INTEGRATION
# ==========================================