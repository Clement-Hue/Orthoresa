from api.models import Doctor
from api.repositoories import db

ortho = db.query(Doctor).first()
print(ortho.rdv)