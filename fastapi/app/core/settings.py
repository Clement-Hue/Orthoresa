import sys

from pydantic import BaseSettings


class Settings(BaseSettings):
    MODE: str = "test" if "pytest" in sys.modules else 'dev'
    PROJECT_NAME: str = 'Orthoresa'
    SECRET_KEY: str
    MYSQL_USER: str
    MYSQL_PASSWORD: str
    MYSQL_HOST: str
    MYSQL_DATABASE: str


settings = Settings(_env_file=".env")
