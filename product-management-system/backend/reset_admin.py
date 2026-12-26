# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

from database import SessionLocal

from database_models import User

from auth import hash_password

from sqlalchemy import select

from getpass import getpass


# ==========================================
# 2. RESET ADMIN PASSWORD
# ==========================================

def reset_admin_password():

    # 2.1 Database session create chestundi

    db = SessionLocal()

    try:

        # 2.2 Existing admin account search chestundi

        admin = db.scalar(

            select(User).where(

                User.username == "admin",

                User.role == "admin"

            )

        )


        # 2.3 Admin exists check chestundi

        if admin is None:

            print("Admin account not found!")

            return


        # 2.4 New password receive chestundi

        password = getpass("Enter new admin password: ")

        confirm_password = getpass("Confirm new password: ")


        # 2.5 Password length validation

        if not 12 <= len(password) <= 128:

            print("Password must contain 12 to 128 characters.")

            return


        # 2.6 Password matching validation

        if password != confirm_password:

            print("Passwords do not match!")

            return


        # 2.7 New password hash create chestundi

        admin.password_hash = hash_password(password)


        # 2.8 Database lo new password save chestundi

        db.commit()


        # 2.9 Success message

        print("Admin password reset successfully!")

        print("Username:", admin.username)

        print("Admin ID:", admin.id)


    except Exception:

        db.rollback()

        print("Password reset failed. Check the database connection.")


    finally:

        # Database session close chestundi

        db.close()


# ==========================================
# 3. EXECUTE PASSWORD RESET
# ==========================================

if __name__ == "__main__":

    reset_admin_password()


# ==========================================
# END OF PASSWORD RESET FILE
# ==========================================