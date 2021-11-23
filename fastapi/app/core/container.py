from dependency_injector import containers, providers

from app import api
from app.modules.user.doctor.service import DoctorService
from app.persistences.database import SQLADatabase
from app.persistences.repositories.unit_of_work import SQLAUnitOfWork


class Container(containers.DeclarativeContainer):

    wiring_config = containers.WiringConfiguration(packages=[api])

    db = providers.Singleton(
        SQLADatabase,
    )

    uow = providers.ContextLocalSingleton(
        SQLAUnitOfWork,
        session_factory=db.provided.session_factory
    )

    doctor_service = providers.Factory(
        DoctorService,
        uow=uow
    )