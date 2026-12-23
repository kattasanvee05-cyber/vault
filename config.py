<<<<<<< Updated upstream
import os
from dotenv import load_dotenv

load_dotenv()


def _parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


class Config:
    """Base application configuration loaded from environment variables."""

    SECRET_KEY = os.environ.get("SECRET_KEY") or os.urandom(32).hex()
    DATABASE_PATH = os.environ.get("DATABASE_PATH", "database/vault.db")
    FLASK_ENV = os.environ.get("FLASK_ENV", "production")
    DEBUG = False
    TESTING = False

    # Session & cookie security
    SESSION_COOKIE_NAME = "team15_session"
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Strict"
    SESSION_COOKIE_SECURE = _parse_bool(
        os.environ.get("SESSION_COOKIE_SECURE"), default=False
    )

    # CSRF protection
    WTF_CSRF_ENABLED = True
    WTF_CSRF_TIME_LIMIT = 3600

    # Nextcloud WebDAV (read strictly from environment; never stored in DB)
    NEXTCLOUD_URL = os.environ.get("NEXTCLOUD_URL", "")
    NEXTCLOUD_USER = os.environ.get("NEXTCLOUD_USERNAME") or os.environ.get(
        "NEXTCLOUD_USER", ""
    )
    NEXTCLOUD_APP_PASSWORD = os.environ.get("NEXTCLOUD_PASSWORD") or os.environ.get(
        "NEXTCLOUD_APP_PASSWORD", ""
    )
    NEXTCLOUD_BACKUP_FOLDER = os.environ.get("NEXTCLOUD_BACKUP_FOLDER", "")
    NEXTCLOUD_VERIFY_TLS = _parse_bool(
        os.environ.get("NEXTCLOUD_VERIFY_TLS"), default=True
    )


class TestingConfig(Config):
    """Configuration used by automated pytest suites."""

    TESTING = True
    DEBUG = False
    WTF_CSRF_ENABLED = False
    SESSION_COOKIE_SECURE = False
    SECRET_KEY = "test-secret-key-not-for-production"
=======

import os
from datetime import timedelta
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")


def _parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


class Config:
    """Base application configuration."""

    SECRET_KEY = os.environ.get("SECRET_KEY") or os.urandom(32).hex()

    # PostgreSQL database
    DATABASE_URL = os.environ.get("DATABASE_URL")

    FLASK_ENV = os.environ.get("FLASK_ENV", "production")
    DEBUG = False
    TESTING = False

    # Session & cookie security
    SESSION_COOKIE_NAME = "team15_session"
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SECURE = _parse_bool(
        os.environ.get("SESSION_COOKIE_SECURE"), default=False
    )
    PERMANENT_SESSION_LIFETIME = timedelta(days=1)
    MAX_CONTENT_LENGTH = 26 * 1024 * 1024

    # CSRF protection
    WTF_CSRF_ENABLED = True
    WTF_CSRF_TIME_LIMIT = 3600

class DevelopmentConfig(Config):
    DEBUG = _parse_bool(os.environ.get("FLASK_DEBUG"), default=True)


class ProductionConfig(Config):
    DEBUG = False
    SESSION_COOKIE_SECURE = _parse_bool(
        os.environ.get("SESSION_COOKIE_SECURE"), default=True
    )


class TestingConfig(Config):
    TESTING = True
    DEBUG = False
    WTF_CSRF_ENABLED = False
    SESSION_COOKIE_SECURE = False
    SECRET_KEY = "test-secret-key-not-for-production"


CONFIG_BY_NAME = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
    "testing": TestingConfig,
}
>>>>>>> Stashed changes
