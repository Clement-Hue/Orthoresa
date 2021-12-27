class ApplicationException(Exception):
    status_code = 400
    headers = {}

    def __init__(self, message:str, type: str):
        self.message = message
        self.type = type

class InvalidCurrentPassword(ApplicationException):
    def __init__(self):
        super().__init__("Le mot de passe actuel est incorrect", type="invalid.current_password")


class UnAuthorized(ApplicationException):
    status_code = 401
    headers = {"WWW-Authenticate": "Bearer"}

    def __init__(self, message: str, type: str):
        super().__init__(message=message, type=type)


class Forbidden(ApplicationException):
    status_code = 403

    def __init__(self, message: str = "Vous n'êtes pas autorisé", type: str = "unallowed.user"):
        super().__init__(message=message, type=type)

class NotFound(ApplicationException):
    status_code = 404

    def __init__(self, message="Ressource non trouvé", type="not_found"):
        super().__init__(message=message, type=type)

class NotFoundUser(NotFound):
    def __init__(self):
        super().__init__(message="Cet utilisateur n'existe pas", type="not_found.user")

class NotFoundPatient(NotFound):
    def __init__(self):
        super().__init__(message="Ce patient n'existe pas", type="not_found.patient")

class InvalidTime(ApplicationException):
    def __init__(self):
        super().__init__(message="L'heure de début ne peut être avant la fin", type="invalid.time")

class NotFoundDoctor(NotFound):
    def __init__(self):
        super().__init__(message="Ce docteur n'existe pas", type="not_found.doctor")

class AlreadyExistEmail(ApplicationException):
    def __init__(self):
        super().__init__(message="Cette adresse email existe déjà", type="already_exist.email")

class AlreadyActivated(ApplicationException):
    def __init__(self):
        super().__init__(message="Cette utilisateur est déja activé", type="already.activated")