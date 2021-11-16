from dependency_injector import containers, providers

from app.api import endpoints
from app.core.settings import settings
from app.core.unit_of_work import SQLAUnitOfWork
from app.repositories.database import SQLADatabase


class Container(containers.DeclarativeContainer):
    wiring_config = containers.WiringConfiguration(packages=[endpoints])
    db = providers.Singleton(SQLADatabase, db_url=f"mysql://{settings.MYSQL_USER}:"
                                              f"{settings.MYSQL_PASSWORD}@"
                                              f"{settings.MYSQL_HOST}/{settings.MYSQL_DATABASE}"
                             )
    unit_of_work = providers.Factory(
        SQLAUnitOfWork, session_factory=db.provided.session_factory
    )

