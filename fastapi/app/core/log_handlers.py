from logging import LogRecord, StreamHandler
from logging.config import ConvertingList
from logging.handlers import SMTPHandler
from logging.handlers import QueueHandler, QueueListener
from queue import Queue
from datetime import datetime

from fast_sqlalchemy.logging.handlers import DatabaseHandler

from app.core.globals import db
from app.persistence.orm.mappings.mapping_logging import logging_table

def database_handler_factory():
    def mapping(record: LogRecord):
        return {"level": record.levelname, "name": record.name, "message": record.message,
                "datetime": datetime.fromtimestamp(record.created),
                "function": record.funcName, "line": record.lineno}
    return DatabaseHandler(db=db, table=logging_table, mapping_logs=mapping)

class MailHandler(SMTPHandler):
    def __init__(self, host:str, port: int, toaddrs: list[str], fromaddr: str,
                 host_user: str, host_password: str):
        super().__init__(
            mailhost=(host, port), fromaddr=fromaddr, toaddrs=toaddrs,
            credentials=(host_user, host_password),
            secure=(), subject="An error occurred"
        )

    def getSubject(self, record: LogRecord) -> str:
        return f"{record.levelname} from {record.name} at {datetime.fromtimestamp(record.created)}"

class QueueListenerHandler(QueueHandler):
    def __init__(self, handlers, respect_handler_level=True):
        super().__init__(Queue(-1))
        handlers = self._resolve_handlers(handlers)
        self._listener = QueueListener(
            self.queue,
            *handlers,
            respect_handler_level=respect_handler_level)
        self._listener.start()

    def _resolve_handlers(self, handlers):
        if not isinstance(handlers, ConvertingList):
            return handlers

        # Indexing the list performs the evaluation.
        return [handlers[i] for i in range(len(handlers))]
