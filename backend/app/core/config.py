import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://postgres:<password>@localhost:5432/incident_logger")
    ALLOWED_ORIGINS: list = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")

settings = Settings()