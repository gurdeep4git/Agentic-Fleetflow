from dotenv import load_dotenv
import os

load_dotenv()


class Settings():
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./fleet.db")
    APP_NAME: str = "Fleet Management API"
    DEBUG: bool = True


def get_settings() -> Settings:
    return Settings()
