import os

from fast_alchemy.event_bus.bus import LocalEventBus
from fast_alchemy.persistence.database import Database
from fast_alchemy.config.yaml import Configuration
from sqlalchemy.engine import URL

from settings import settings, ROOT_DIR

db = Database(
    URL.create(
        drivername="mariadb+pymysql", username=settings.MYSQL_USER,
        password=settings.MYSQL_PASSWORD,
        host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
)

config = Configuration(os.path.join(ROOT_DIR, "config"))
config.load_config()

local_event_bus = LocalEventBus()