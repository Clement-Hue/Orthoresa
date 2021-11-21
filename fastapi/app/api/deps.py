from fastapi import Depends
from app.persistences.repositories.unit_of_work import SQLAUnitOfWork


def get_unit_of_work():
    uow = SQLAUnitOfWork()
    return uow


def get_service(Service):
    def inner(uow=Depends(get_unit_of_work)):
        return Service(uow)
    return inner
