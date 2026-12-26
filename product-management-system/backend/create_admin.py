# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

from database import SessionLocal

from database_models import User

from auth import hash_password

from sqlalchemy import select, or_

from sqlalchemy.exc import IntegrityError

from models import UserRegister

from pydantic import ValidationError

from getpass import getpass


# ==========================================
# 2. CREATE ADMIN FUNCTION
# ==========================================

def create_admin():

    # 2.1 Admin details receive chestundi

    username = input("Enter admin username: ").strip().lower()

    email = input("Enter admin email: ").strip().lower()

    password = getpass("Enter admin password: ")

    confirm_password = getpass("Confirm admin password: ")


    # ======================================
    # 2.2 VALIDATE ADMIN DETAILS
    # ======================================

    if password != confirm_password:

        print("Passwords do not match.")

        return


    if not username.isalnum():

        print("Username must contain letters or numbers.")

        return


    try:

        details = UserRegister(
            username=username,
            email=email,
            password=password
        )

    except ValidationError:

        print("Invalid username, email or password.")

        return


    # ======================================
    # 2.3 CREATE DATABASE SESSION
    # ======================================

    db = SessionLocal()

    try:

        # ==================================
        # 2.4 CHECK EXISTING USER
        # ==================================

        existing_user = db.scalar(

            select(User).where(

                or_(
                    User.username == username,
                    User.email == email
                )

            )

        )


        if existing_user:

            print("Username or email already exists.")

            return


        # ==================================
        # 2.5 CREATE ADMIN ACCOUNT
        # ==================================

        new_admin = User(

            username=details.username,

            email=str(details.email).lower(),

            password_hash=hash_password(details.password),

            role="admin",

            name="Administrator"

        )


        # ==================================
        # 2.6 SAVE ADMIN IN DATABASE
        # ==================================

        db.add(new_admin)

        db.commit()

        db.refresh(new_admin)


        # ==================================
        # 2.7 SUCCESS MESSAGE
        # ==================================

        print("Admin account created successfully!")

        print("Admin ID:", new_admin.id)

        print("Username:", new_admin.username)

        print("Role:", new_admin.role)


    except IntegrityError:

        db.rollback()

        print("Username or email already exists.")


    finally:

        # Database session close chestundi

        db.close()


# ==========================================
# 3. EXECUTE ADMIN CREATION
# ==========================================

if __name__ == "__main__":

    create_admin()


# ==========================================
# END OF ADMIN CREATION FILE
# NEXT: TEST ADMIN AUTHENTICATION
# ==========================================