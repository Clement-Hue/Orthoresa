import sys
import os
from typing import Literal

from pydantic import BaseSettings
from pydantic.schema import timedelta


class Settings(BaseSettings):
    PROJECT_NAME: str = 'Orthoresa'
    DOMAIN: str = "orthoresa.fr"
    SECRET_KEY: str
    LOCAL = 'fr_FR'
    MODE: Literal['test', 'dev', 'prod'] = "test" if "pytest" in sys.modules else 'dev'
    ACCESS_TOKEN_EXPIRE = timedelta(minutes=30)
    REFRESH_TOKEN_EXPIRE = timedelta(weeks=1)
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

    CELERY_BROKER_URL: str = "memory://"
    CELERY_TASK_ALWAYS_EAGER = False
    CELERY_TASK_EAGER_PROPAGATES = False



ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
settings = Settings(_env_file= os.path.join(ROOT_DIR,".env"))
