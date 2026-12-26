# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

import os
import secrets
import hashlib
import logging

from collections import deque
from threading import Lock
from time import monotonic

from datetime import datetime, timedelta, timezone

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    BackgroundTasks,
    Request
)

from sqlalchemy import select, update, func
from sqlalchemy.orm import Session

from database import get_db, SessionLocal

from database_models import User, PasswordResetToken

from models import (
    ForgotPasswordRequest,
    ResetPasswordRequest,
    PasswordRecoveryResponse
)

from auth import hash_password

from email_service import send_reset_email, send_email


# ==========================================
# 2. CONFIGURATION
# ==========================================

router = APIRouter(prefix="/api/auth")

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
).rstrip("/")

RESET_EXPIRE_MINUTES = 10

logger = logging.getLogger(__name__)


# ==========================================
# 3. REQUEST LIMIT CONFIGURATION
# ==========================================

request_history = {}

request_lock = Lock()


def check_request_limit(request, action, limit):

    # Client IP and operation identify chestundi

    client_ip = request.client.host if request.client else "unknown"

    key = (action, client_ip)

    now = monotonic()

    with request_lock:

        # Expired request records remove chestundi

        for old_key in list(request_history):

            history = request_history[old_key]

            while history and now - history[0] >= 60:

                history.popleft()

            if not history:

                del request_history[old_key]


        # Memory usage limit chestundi

        if key not in request_history:

            if len(request_history) >= 10000:

                raise HTTPException(
                    status_code=429,
                    detail="Please try again later."
                )

            request_history[key] = deque()


        history = request_history[key]


        # Too many requests prevent chestundi

        if len(history) >= limit:

            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please try again later."
            )

        history.append(now)


# ==========================================
# 4. GENERATE TOKEN HASH
# ==========================================

def generate_token_hash(token):

    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()


# ==========================================
# 5. CREATE AND SEND RESET TOKEN
# ==========================================

def process_reset_request(email):

    # Database session create chestundi

    with SessionLocal() as db:

        try:

            # 5.1 Registered customer search chestundi

            user = db.scalar(

                select(User).where(

                    User.email == email,

                    User.role == "customer"

                ).with_for_update()

            )


            if user is None:

                return


            # 5.2 Current time

            now = datetime.now(timezone.utc)


            # 5.3 Account reset request limit check

            recent_requests = db.scalar(

                select(func.count(PasswordResetToken.id)).where(

                    PasswordResetToken.user_id == user.id,

                    PasswordResetToken.created_at >=
                    now - timedelta(hours=1)

                )

            )

            if recent_requests >= 3:

                return


            # 5.4 Secure random token create chestundi

            token = secrets.token_urlsafe(32)


            # 5.5 Hashed token database lo save chestundi

            reset_record = PasswordResetToken(

                user_id=user.id,

                token_hash=generate_token_hash(token),

                expires_at=now + timedelta(
                    minutes=RESET_EXPIRE_MINUTES
                )

            )

            db.add(reset_record)

            receiver = user.email

            db.commit()


            # 5.6 Reset link generate chestundi

            reset_link = (
                f"{FRONTEND_URL}/#reset-token={token}"
            )


            # 5.7 Registered email ki link send chestundi

            send_reset_email(receiver, reset_link)


        except Exception:

            db.rollback()

            # Sensitive details log cheyakudadhu

            logger.warning("Password recovery request failed.")


# ==========================================
# 6. FORGOT PASSWORD API
# ==========================================

@router.post(
    "/forgot-password",
    response_model=PasswordRecoveryResponse
)

def forgot_password(

    data: ForgotPasswordRequest,

    request: Request,

    background_tasks: BackgroundTasks

):

    # 6.1 Repeated requests prevent chestundi

    check_request_limit(request, "forgot", 5)


    # 6.2 Email processing background lo chestundi

    background_tasks.add_task(

        process_reset_request,

        str(data.email).strip().lower()

    )


    # 6.3 Generic response return chestundi

    return {

        "message": (
            "If the email is registered, "
            "a password reset link will be sent."
        )

    }


# ==========================================
# 7. SEND RESET SUCCESS NOTIFICATION
# ==========================================

def notify_password_reset(email):

    try:

        send_email(

            email,

            "Me Store - Password Changed",

            "Your Me Store password was successfully reset."

        )

    except Exception:

        logger.warning("Password reset notification failed.")


# ==========================================
# 8. RESET PASSWORD API
# ==========================================

@router.post(
    "/reset-password",
    response_model=PasswordRecoveryResponse
)

def reset_password(

    data: ResetPasswordRequest,

    request: Request,

    background_tasks: BackgroundTasks,

    db: Session = Depends(get_db)

):

    # 8.1 Repeated requests prevent chestundi

    check_request_limit(request, "reset", 10)


    # 8.2 Received token hash chestundi

    token_hash = generate_token_hash(data.token)


    # 8.3 Token owner identify chestundi

    user_id = db.scalar(

        select(PasswordResetToken.user_id).where(

            PasswordResetToken.token_hash == token_hash

        )

    )


    invalid_token = HTTPException(

        status_code=400,

        detail="Invalid or expired reset link."

    )

    if user_id is None:

        raise invalid_token


    # 8.4 Concurrent password changes prevent chestundi

    user = db.scalar(

        select(User).where(

            User.id == user_id

        ).with_for_update()

    )

    if user is None or user.role != "customer":

        raise invalid_token


    # 8.5 Reset token retrieve chestundi

    reset_record = db.scalar(

        select(PasswordResetToken).where(

            PasswordResetToken.token_hash == token_hash

        ).with_for_update()

    )

    now = datetime.now(timezone.utc)


    # 8.6 Expired or used token check chestundi

    if (

        reset_record is None or

        reset_record.used_at is not None or

        reset_record.expires_at <= now

    ):

        raise invalid_token


    # 8.7 New password hash chesi update chestundi

    user.password_hash = hash_password(

        data.new_password

    )


    # 8.8 Old login tokens invalidate chestundi

    user.token_version += 1


    # 8.9 All existing reset tokens invalidate chestundi

    db.execute(

        update(PasswordResetToken).where(

            PasswordResetToken.user_id == user.id,

            PasswordResetToken.used_at.is_(None)

        ).values(used_at=now)

    )


    # 8.10 Changes database lo save chestundi

    receiver = user.email

    db.commit()


    # 8.11 Confirmation email send chestundi

    background_tasks.add_task(

        notify_password_reset,

        receiver

    )


    # 8.12 Success response

    return {

        "message": "Password reset successfully."

    }


# ==========================================
# END OF PASSWORD RECOVERY APIs
# ==========================================