
class ApplicationException(Exception):
    def __init__(self, message:str, type: str):
        self.message = message
        self.type = type


class AlreadyExistEmail(ApplicationException):
    def __init__(self):
        super().__init__(message="Cette adresse email existe déjà", type="already_exist.email")
