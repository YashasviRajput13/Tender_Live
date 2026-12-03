import logging
import os

from sqlalchemy import create_engine
from sqlalchemy import text
from sqlalchemy.engine import make_url
from sqlalchemy.orm import declarative_base, sessionmaker
from config import settings

logger = logging.getLogger(__name__)


def create_database_engine(url: str):
    database_url = make_url(url)
    is_sqlite = database_url.get_backend_name() == "sqlite"

    if is_sqlite:
        engine = create_engine(
            database_url,
            connect_args={"check_same_thread": False},
            pool_pre_ping=True,
        )
    else:
        engine = create_engine(
            database_url,
            pool_size=10,
            max_overflow=20,
            pool_recycle=1800,
            pool_pre_ping=True,
            connect_args={"connect_timeout": 5},
        )

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except Exception:
        engine.dispose()
        raise

    logger.info(
        "Connected to database using SQLAlchemy dialect=%s driver=%s",
        database_url.get_backend_name(),
        database_url.get_driver_name(),
    )
    return engine


def _is_production() -> bool:
    return (
        settings.APP_ENV.strip().lower() in {"prod", "production"}
        or os.environ.get("RENDER", "").strip().lower() == "true"
    )


database_url = settings.DATABASE_URL.strip()
if not database_url:
    if _is_production():
        raise RuntimeError("DATABASE_URL must be configured in production.")
    database_url = settings.LOCAL_DB_FALLBACK_URL

try:
    engine = create_database_engine(database_url)
except Exception as err:
    try:
        configured_backend = make_url(database_url).get_backend_name()
    except Exception:
        configured_backend = None

    if _is_production() or configured_backend == "sqlite":
        logger.exception("Could not connect to the configured database.")
        raise RuntimeError(
            "Could not connect to the configured database. Verify DATABASE_URL "
            "and the installed database driver."
        ) from err

    logger.warning(
        "Configured database is unavailable; using the local SQLite database "
        "because this is a development environment.",
        exc_info=True,
    )
    engine = create_database_engine(settings.LOCAL_DB_FALLBACK_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
