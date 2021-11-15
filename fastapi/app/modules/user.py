from abc import ABC


class User(ABC):
    def __init__(self,  password, email, firstname, lastname, subscription_date=None,
                 is_active=False, phone_number=''):
        self.subscription_date = subscription_date
        self.firstname = firstname
        self.lastname = lastname
        self.email = email
        self.password = password
        self.is_active = is_active
        self.phone_number = phone_number


