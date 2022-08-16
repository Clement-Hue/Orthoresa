import os, sys, logging.config

from fast_sqlalchemy.event_bus.bus import LocalEventBus
from fast_sqlalchemy.persistence.database import Database
from fast_sqlalchemy.config.yaml import Configuration
from sqlalchemy.engine import URL
from settings import ROOT_DIR


config = Configuration(os.path.join(ROOT_DIR, "config"))
config.load_config(os.path.join(ROOT_DIR, ".env"))
if "pytest" in sys.modules:
    config["mode"].set("test")
    config["celery"].set({
        "broker_url" : "memory://",
        "task_always_eager": True,
        "task_eager_propagates":True
    })
    config["email"].set({**config["email"].get(), "backend": "app.core.email.backend.DummyBackend",
                         "tls": False,
                         "default_from_email":"orthoresa@test.fr" })

logging.config.dictConfig(config["logging"].get(dict))

db = Database(
    URL.create(
        drivername="mariadb+pymysql", username = config["database"]["user"].get(str),
        password=config["database"]["password"].get(str),
        host =config["database"]["host"].get(str), database = config["database"]["name"].get(str)),
    autoflush=False
)


local_event_bus = LocalEventBus()