class ApplicationException(Exception):
    status_code = 400
    headers = {}

    def __init__(self, message: str, type: str):
        self.message = message
        self.type = type


class InvalidCurrentPassword(ApplicationException):
    def __init__(self):
        super().__init__("Le mot de passe actuel est incorrect", type="invalid.current_password")


class OverlapRdv(ApplicationException):
    def __init__(self):
        super().__init__("Un rendez-vous est déjà présent à ces horaires", type="overlap.rdv")


class OverlapAbs(ApplicationException):
    def __init__(self):
        super().__init__("Une absence est déjà présente à ces horaires", type="overlap.abs")


class UnAuthorized(ApplicationException):
    status_code = 401
    headers = {"WWW-Authenticate": "Bearer"}

    def __init__(self, message: str, type: str):
        super().__init__(message=message, type=type)


class InvalidToken(UnAuthorized):
    def __init__(self, message="Token invalide", type="invalid.token"):
        super().__init__(message=message, type=type)


class ExpiredToken(InvalidToken):
    def __init__(self):
        super().__init__(message="Token expiré", type="expired.token")


class AccountNotActivated(UnAuthorized):
    def __init__(self):
        super().__init__(message="Ce compte n'est pas actif", type="not_actif.account")


class Forbidden(ApplicationException):
    status_code = 403

    def __init__(self, message: str = "Vous n'êtes pas autorisé", type: str = "not_allowed.user"):
        super().__init__(message=message, type=type)

class DontOwnDoctor(Forbidden):
    def __init__(self):
        super().__init__(type="not_owner.doctor")

class DontOwnPatient(Forbidden):
    def __init__(self):
        super().__init__(type="not_owner.patient")

class DontOwnRdv(Forbidden):
    def __init__(self):
        super().__init__(type="not_owner.rendez-vous")

class DontOwnAbsence(Forbidden):
    def __init__(self):
        super().__init__(type="not_owner.absence")

class NotFound(ApplicationException):
    status_code = 404

    def __init__(self, message="Ressource non trouvé", type="not_found"):
        super().__init__(message=message, type=type)


class NotFoundAbsence(NotFound):
    def __init__(self):
        super().__init__(message="Cette absence n'existe pas", type="not_found.abs")


class NotFoundRendezVous(NotFound):
    def __init__(self):
        super().__init__(message="Ce rendez-vous n'existe pas", type="not_found.rdv")


class NotFoundUser(NotFound):
    def __init__(self):
        super().__init__(message="Cet utilisateur n'existe pas", type="not_found.user")


class NotFoundPatient(NotFound):
    def __init__(self):
        super().__init__(message="Ce patient n'existe pas", type="not_found.patient")


class NotFoundDoctor(NotFound):
    def __init__(self):
        super().__init__(message="Ce docteur n'existe pas", type="not_found.doctor")


class AlreadyExistEmail(ApplicationException):
    def __init__(self, value):
        super().__init__(message=f"L'adresse email {value} est déja enregistrée", type="already_exist.email")


class AlreadyActivated(ApplicationException):
    def __init__(self):
        super().__init__(message="Cette utilisateur est déja activé", type="already.activated")


class UnconfirmedRdv(ApplicationException):
    def __init__(self):
        super().__init__(message="Un rendez-vous ne peut être déconfirmé", type="unconfirmed.rdv")


class RequestError(Exception):
    pass


class TooLateCancellation(ApplicationException):
    def __init__(self):
        super().__init__(message="Vous ne pouvez annuler un rendez-vous confirmé par votre orthophoniste moins de 48h avant.\
            Veuillez contacter directement votre orthophoniste", type="cancel.too_late")
