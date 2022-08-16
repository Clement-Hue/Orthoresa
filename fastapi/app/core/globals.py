import os, sys, logging.config

from fast_sqlalchemy.event_bus.bus import LocalEventBus
from fast_sqlalchemy.persistence.database import Database
from fast_sqlalchemy.config.yaml import Configuration
from sqlalchemy.engine import URL
from settings import ROOT_DIR


config = Configuration(os.path.join(ROOT_DIR, "config"), os.path.join(ROOT_DIR, "config/test"))
config.load_config(os.path.join(ROOT_DIR, ".env"), use_test_config='pytest' in sys.modules)

logging.config.dictConfig(config["logging"])

db = Database(
    URL.create(
        drivername="mariadb+pymysql", username = config["database"]["user"],
        password=config["database"]["password"],
        host =config["database"]["host"], database = config["database"]["name"]),
    autoflush=False
)


local_event_bus = LocalEventBus()