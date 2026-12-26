# ==========================================
# 1. REQUIRED IMPORTS
# ==========================================

import os
import smtplib
import ssl

from email.message import EmailMessage
from dotenv import load_dotenv


# ==========================================
# 2. LOAD ENVIRONMENT VARIABLES
# ==========================================

load_dotenv()

SMTP_HOST = os.getenv("SMTP_HOST")

SMTP_PORT = int(os.getenv("SMTP_PORT", "465"))

SMTP_EMAIL = os.getenv("SMTP_EMAIL")

SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")


# ==========================================
# 3. SEND EMAIL FUNCTION
# ==========================================

def send_email(receiver, subject, body):

    # 3.1 SMTP configuration check chestundi

    if not all([SMTP_HOST, SMTP_EMAIL, SMTP_PASSWORD]):

        raise RuntimeError("SMTP configuration missing")


    # 3.2 Email message create chestundi

    message = EmailMessage()

    message["From"] = SMTP_EMAIL

    message["To"] = receiver

    message["Subject"] = subject

    message.set_content(body)


    # 3.3 Secure SSL connection create chestundi

    context = ssl.create_default_context()


    # 3.4 Gmail SMTP server connect chestundi

    with smtplib.SMTP_SSL(

        SMTP_HOST,

        SMTP_PORT,

        context=context,

        timeout=15

    ) as server:


        # SMTP authentication

        server.login(SMTP_EMAIL, SMTP_PASSWORD)


        # Email send chestundi

        server.send_message(message)


# ==========================================
# 4. PASSWORD RESET EMAIL
# ==========================================

def send_reset_email(receiver, reset_link):

    subject = "Me Store - Password Reset"

    body = f"""
Hello,

We received a password reset request for your Me Store account.

Reset your password using this link:

{reset_link}

This link expires in 10 minutes.

If you did not request a password reset,
you can ignore this email.

Thank you,
Me Store
"""

    send_email(receiver, subject, body)


# ==========================================
# END OF EMAIL SERVICE
# NEXT: PASSWORD RESET DATABASE MODEL
# ==========================================