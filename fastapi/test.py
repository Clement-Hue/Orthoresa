from api.models import Ortho
from api.repositoories import db

ortho = db.query(Ortho).first()
print(ortho.rdv)