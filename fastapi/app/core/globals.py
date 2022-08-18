import os, sys, logging.config

from fast_sqlalchemy.event_bus.bus import LocalEventBus
from fast_sqlalchemy.persistence.database import Database
from fast_sqlalchemy.config.yaml import Configuration
from sqlalchemy.engine import URL
from settings import ROOT_DIR


config = Configuration(os.path.join(ROOT_DIR, "config"), env_path=os.path.join(ROOT_DIR, ".env"))
config.load_config(env="test" if 'pytest' in sys.modules else os.getenv("MODE", None))

logging.config.dictConfig(config["logging"])

db = Database(
    URL.create(
        drivername="mariadb+pymysql", username = config["database"]["user"],
        password=config["database"]["password"], port=config["database"]["port"],
        host =config["database"]["host"], database = config["database"]["name"]),
    autoflush=False
)


local_event_bus = LocalEventBus()