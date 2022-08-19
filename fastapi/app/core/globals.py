from fast_sqlalchemy.event_bus.bus import LocalEventBus
from fast_sqlalchemy.persistence.database import Database
from sqlalchemy.engine import URL
from settings import config


db = Database(
    URL.create(
        drivername="mariadb+pymysql", username = config["database"]["user"],
        password=config["database"]["password"], port=config["database"]["port"],
        host =config["database"]["host"], database = config["database"]["name"]),
    autoflush=False, echo=False
)


local_event_bus = LocalEventBus()