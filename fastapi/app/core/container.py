from dependency_injector import containers, providers

from app import api, modules
from app.modules.user.doctor.service import DoctorService
from app.persistences.repositories.unit_of_work import SQLAUnitOfWork


class Container(containers.DeclarativeContainer):

    wiring_config = containers.WiringConfiguration(packages=[api, modules])

    uow = providers.ContextLocalSingleton(
        SQLAUnitOfWork
    )

    doctor_service = providers.Factory(
        DoctorService,
        uow=uow
    )