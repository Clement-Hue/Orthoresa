import sys
import os

from pydantic import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str
    LOCAL = 'fr_FR'
    MODE: str = "test" if "pytest" in sys.modules else 'dev'
    PROJECT_NAME: str = 'Orthoresa'
    SECRET_KEY: str
    MYSQL_USER: str
    MYSQL_PASSWORD: str
    MYSQL_HOST: str
    MYSQL_DATABASE: str


ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
settings = Settings(_env_file= os.path.join(ROOT_DIR,".env"))
