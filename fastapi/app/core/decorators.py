from .unit_of_work import uow

def repository(name: str):
    """
    Register a repository in the unit of work
    """
    def wrapper(target):
        setattr(uow, name, target())
        return target
    return wrapper
