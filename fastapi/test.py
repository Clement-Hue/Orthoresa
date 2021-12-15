from app.core.commands import CommandBus
from app.core.container import Container
from app.core.exceptions import ApplicationException
from app.modules.user import Login

Container()
bus = CommandBus()
print('Enter your email:')
email = input()
print('Enter your password:')
password = input()

try:
    res = bus.dispatch(Login(email=email, password=password))
    print(res)
except ApplicationException as e:
    print(e.message)