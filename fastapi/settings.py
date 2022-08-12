import sys
import os
from typing import Literal, List

from pydantic import BaseSettings, Field
from pydantic.schema import timedelta
from sqlalchemy.engine import URL


class Settings(BaseSettings):
    ROOT_DIR = os.path.dirname(os.path.abspath(__file__))  # This is your Project Root
    PROJECT_NAME: str = 'Orthoresa'
    DOMAIN: str = "orthoresa.fr"
    PROTOCOL: str = "https"
    CORS_ORIGIN: List[str] = ["http://localhost:3000"]
    SECRET_KEY: str
    LOCAL = 'fr_FR'
    MODE: Literal['test', 'dev', 'prod'] = "test" if "pytest" in sys.modules else 'dev'
    ACCESS_TOKEN_EXPIRE = timedelta(minutes=30)
    REFRESH_TOKEN_EXPIRE = timedelta(weeks=1)
    RESET_TOKEN_EXPIRE = timedelta(minutes=10)
    MYSQL_USER: str
    MYSQL_PASSWORD: str
    MYSQL_HOST: str
    MYSQL_DATABASE: str
    EMAIL_BACKEND = "app.core.email.backend.SMTPBackend"
    EMAIL_HOST: str = None
    EMAIL_PORT: str = None
    EMAIL_HOST_USER: str = None
    DEFAULT_FROM_EMAIL: str = None
    EMAIL_HOST_PASSWORD: str = None
    EMAIL_USE_TLS: bool = True
    REDIS_SERVER: str = None

    CELERY_BROKER_URL: str = Field("memory://", env="REDIS_SERVER")
    CELERY_TASK_ALWAYS_EAGER = False
    CELERY_TASK_EAGER_PROPAGATES = False


ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
settings = Settings(_env_file=os.path.join(ROOT_DIR, ".env"))

url = URL.create(
    drivername="mariadb+pymysql", username=settings.MYSQL_USER,
    password=settings.MYSQL_PASSWORD,
    host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
