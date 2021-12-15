from dependency_injector import containers, providers

from app import api, modules
from app.core.commands import CommandBus
from app.modules.user import UserService
from app.modules.user.doctor.service import DoctorService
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

    bus = providers.Factory(
        CommandBus
    )

    doctor_service = providers.Factory(
        DoctorService,
        uow=uow
    )

    user_service = providers.Factory(
        UserService,
        uow=uow
    )