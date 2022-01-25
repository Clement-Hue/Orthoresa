import random

from app.core.utils import pwd_context
from app.modules.user.models import User


def update_user_password(user:User, plain_password: str):
    valid, new_hash = pwd_context.verify_and_update(plain_password, user.password)
    if valid and new_hash:
        user.password = new_hash
        
def generate_password(passlen=6):
    """
    Generate a random password
    :param passlen: the length of the password
    :return: random password
    """
    s = "abcdefghijklmnopqrstuvwxyz01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()?"
    password = "".join(random.sample(s, passlen))
    return password
