# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

import os
import jwt

from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv

from pwdlib import PasswordHash

from fastapi import Depends, HTTPException

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from sqlalchemy.orm import Session

from database import get_db

from database_models import User


# ==========================================
# 2. JWT CONFIGURATION
# ==========================================

load_dotenv()

SECRET_KEY = os.getenv("JWT_SECRET_KEY")

# Secret key exists check chestundi

if not SECRET_KEY or len(SECRET_KEY) < 32:

    raise RuntimeError("Valid JWT secret key is required")


# Token signing algorithm

ALGORITHM = "HS256"

# Token validity time

ACCESS_TOKEN_EXPIRE_MINUTES = 60


# ==========================================
# 3. PASSWORD HASHING CONFIGURATION
# ==========================================

password_hasher = PasswordHash.recommended()

# Invalid login timing protection

DUMMY_HASH = password_hasher.hash("dummy-password")


# ==========================================
# 4. HASH PASSWORD
# ==========================================

def hash_password(password):

    # Original password ni hash ga convert chestundi

    return password_hasher.hash(password)


# ==========================================
# 5. VERIFY PASSWORD
# ==========================================

def verify_password(password, hashed_password):

    # Password and stored hash compare chestundi

    return password_hasher.verify(

        password,

        hashed_password

    )


# ==========================================
# 6. CREATE JWT TOKEN
# ==========================================

def create_access_token(user_id, token_version):

    # 6.1 Token expiration time

    now = datetime.now(timezone.utc)

    expire = now + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )


    # 6.2 Token payload

    payload = {

        "sub": str(user_id),

        "iat": now,

        "exp": expire,

        "token_version": token_version

    }


    # 6.3 Signed token generate chestundi

    return jwt.encode(

        payload,

        SECRET_KEY,

        algorithm=ALGORITHM

    )


# ==========================================
# END OF BLOCK 6
# NEXT: BLOCK 7 - BEARER TOKEN CONFIGURATION
# ==========================================

# ==========================================
# 7. BEARER TOKEN CONFIGURATION
# ==========================================

security = HTTPBearer()


# ==========================================
# 8. GET CURRENT USER
# ==========================================

def get_current_user(

    credentials: HTTPAuthorizationCredentials = Depends(security),

    db: Session = Depends(get_db)

):

    # 8.1 Invalid token error

    credentials_error = HTTPException(

        status_code=401,

        detail="Invalid or expired token",

        headers={"WWW-Authenticate": "Bearer"}

    )


    # 8.2 Token decode and validate

    try:

        payload = jwt.decode(

            credentials.credentials,

            SECRET_KEY,

            algorithms=[ALGORITHM],

            options={

                "require": [
                    "sub",
                    "iat",
                    "exp",
                    "token_version"
                ]

            }

        )

        user_id = int(payload["sub"])

        token_version = payload["token_version"]


        # Token version type validate chestundi

        if type(token_version) is not int:

            raise credentials_error


    except (jwt.InvalidTokenError, ValueError, TypeError):

        raise credentials_error


    # 8.3 Database nundi user retrieve chestundi

    user = db.get(User, user_id)


    # 8.4 User exists check

    if user is None:

        raise credentials_error


    # 8.5 JWT version and database version compare

    if token_version != user.token_version:

        raise credentials_error


    # 8.6 Valid user return chestundi

    return user


# ==========================================
# END OF BLOCK 8
# NEXT: BLOCK 9 - ADMIN AUTHORIZATION
# ==========================================
# ==========================================
# 9. ADMIN AUTHORIZATION
# ==========================================

def require_admin(

    current_user: User = Depends(get_current_user)

):

    # Admin role check chestundi

    if current_user.role != "admin":

        raise HTTPException(

            status_code=403,

            detail="Admin access required"

        )


    return current_user


# ==========================================
# END OF AUTHENTICATION FILE
# NEXT: MAIN.PY AUTHENTICATION APIs
# ==========================================