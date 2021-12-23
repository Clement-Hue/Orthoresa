from dependency_injector import containers, providers

from app import api, modules
from app.core.commands import CommandBus, TransactionMiddleware
from app.core.emails.service import EmailService
from app.core.events import EventBus
from app.persistences.database import SQLADatabase
from app.core.unit_of_work import SQLAUnitOfWork


class Container(containers.DeclarativeContainer):

    wiring_config = containers.WiringConfiguration(packages=[api, modules])

    db = providers.Singleton(
        SQLADatabase,
    )


    uow = providers.ContextLocalSingleton(
        SQLAUnitOfWork,
        session_factory=db.provided.session_factory
    )

    email_service = providers.ContextLocalSingleton(
        EmailService
    )

    event_bus = providers.ContextLocalSingleton(
        EventBus
    )

    transaction_middleware = providers.Factory(
        TransactionMiddleware,
        uow=uow
    )

    bus = providers.ContextLocalSingleton(
        CommandBus,
        transaction_middleware
    )
