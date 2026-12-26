# ==========================================
# 1. IMPORT REQUIRED MODULES
# ==========================================

import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from sqlalchemy.orm import DeclarativeBase, sessionmaker


# ==========================================
# 2. LOAD ENVIRONMENT VARIABLES
# ==========================================

# .env file nundi credentials load chestundi

load_dotenv()


# ==========================================
# 3. DATABASE CONFIGURATION
# ==========================================

# PostgreSQL connection URL create chestundi

DATABASE_URL = URL.create(

    drivername="postgresql+psycopg2",

    username=os.getenv("DB_USER"),

    password=os.getenv("DB_PASSWORD"),

    host=os.getenv("DB_HOST"),

    port=int(os.getenv("DB_PORT", "5432")),

    database=os.getenv("DB_NAME")

)


# ==========================================
# 4. CREATE DATABASE ENGINE
# ==========================================

# Python ki PostgreSQL connection provide chestundi

engine = create_engine(

    DATABASE_URL,

    pool_pre_ping=True

)


# ==========================================
# 5. CREATE SESSION FACTORY
# ==========================================

# Database operations perform cheyadaniki

SessionLocal = sessionmaker(

    bind=engine,

    autoflush=False,

    autocommit=False

)


# ==========================================
# 6. CREATE BASE CLASS
# ==========================================

# Database table models create cheyadaniki

class Base(DeclarativeBase):

    pass


# ==========================================
# 7. DATABASE SESSION FUNCTION
# ==========================================

def get_db():

    # Database session create chestundi

    db = SessionLocal()

    try:

        # API function ki session provide chestundi

        yield db

    finally:

        # Work complete ayyaka session close chestundi

        db.close()


# ==========================================
# 8. TEST DATABASE CONNECTION
# ==========================================

if __name__ == "__main__":

    try:

        with engine.connect() as connection:

            connection.execute(text("SELECT 1"))

            print("Database connected successfully!")

    except Exception as error:

        print("Database connection failed!")

        print(error)


# ==========================================
# END OF DATABASE CONNECTION FILE
# NEXT: DATABASE MODELS
# ==========================================