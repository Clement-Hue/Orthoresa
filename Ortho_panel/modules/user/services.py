from users.models import User

def update_user(user:User, prenom: str, nom:str,  numero_tel: str,
                email: str):
    user.prenom = prenom
    user.nom = nom
    user.numero_tel = numero_tel
    user.email = email
    user.clean_and_save()

def create_user(prenom: str, nom: str, is_active: bool, is_ortho: bool, numero_tel: str,
                email: str, password: str):
    user = User(prenom=prenom.title(), nom=nom.title(), is_active=is_active,
                          is_ortho=is_ortho, numero_tel=numero_tel, email=email, password=password)
    user.full_clean()
    user.set_password(password)
    user.save(force_insert=True)
    return user

