from api.models import Doctor
from api.repositoories.engine import db

doctor: Doctor = db.query(Doctor).first()
print(doctor.patients[0].pseudo)