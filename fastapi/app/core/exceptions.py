class ApplicationException(Exception):
    status_code = 400

    def __init__(self, message:str, type: str):
        self.message = message
        self.type = type


class AlreadyExistEmail(ApplicationException):
    def __init__(self):
        super().__init__(message="Cette adresse email existe déjà", type="already_exist.email")

class UnAuthorized(ApplicationException):
    status_code = 401

    def __init__(self, message: str, type: str):
        super().__init__(message=message, type=type)