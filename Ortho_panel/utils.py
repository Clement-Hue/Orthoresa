import random


def generate_password():
    list_caractere = "abcdefghijklmnopqrstuvwxyz01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()?"
    passlen = 6
    password = "".join(random.sample(list_caractere, passlen))
    return password
