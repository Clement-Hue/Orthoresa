import os, sys

from fast_alchemy.event_bus.bus import LocalEventBus
from fast_alchemy.persistence.database import Database
from fast_alchemy.config.yaml import Configuration
from sqlalchemy.engine import URL
from dotenv import load_dotenv
from settings import settings, ROOT_DIR

load_dotenv()

config = Configuration(os.path.join(ROOT_DIR, "config"))
config.load_config()
if "pytest" in sys.modules:
    config["mode"].set("test")


db = Database(
    URL.create(
        drivername="mariadb+pymysql", username=settings.MYSQL_USER,
        password=settings.MYSQL_PASSWORD,
        host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
)


local_event_bus = LocalEventBus()