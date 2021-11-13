from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Table, BigInteger, ForeignKey, join
from sqlalchemy.orm import relationship

from api.models import Absence, RendezVous, User, Setting
from api.models.doctor import Doctor
from api.models.patient import Patient, Details
from api.repositoories.orm.registry import mapper_registry

user_table = Table(
    'user',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('password', String(128)),
    Column('nom', String(20)),
    Column('prenom', String(20)),
    Column('numero_tel', String(10)),
    Column('email', String(255)),
    Column('is_active', Boolean()),
    Column('is_ortho', Boolean()),
    Column('is_admin', Boolean(), default=False),
    Column('reception_mail', Boolean(), default=True),
    Column('date_inscription', DateTime(), default=datetime.now()),
    Column('last_login', DateTime()),
)

details_table = Table(
    'patient_details',
    mapper_registry.metadata,
    Column('pseudo', String(255)),
    Column('rdv_duration', BigInteger()),
    Column('ortho_id', ForeignKey('user.id')),
    Column('patient_id', ForeignKey('user.id'), primary_key=True)
)

mapper_registry.map_imperatively(User, user_table, properties={
    'subscription_date': user_table.c.date_inscription,
    'lastname': user_table.c.nom,
    'firstname': user_table.c.prenom,
    'phone_number': user_table.c.numero_tel,
}, polymorphic_on=user_table.c.is_ortho)

mapper_registry.map_imperatively(Doctor, inherits=User, polymorphic_identity=True, properties={
    'absences': relationship(Absence, back_populates='doctor'),
    'setting': relationship(Setting, back_populates='doctor', uselist=False),
    'patients': relationship(Details, foreign_keys=details_table.c.ortho_id, back_populates='doctor'),
    'rdv': relationship(RendezVous,secondary=details_table, overlaps='patients',
                        viewonly=True,
                        primaryjoin='Doctor.id == Details.ortho_id', secondaryjoin='RendezVous.patient_id == Details.patient_id')
})
mapper_registry.map_imperatively(Patient, inherits=User, polymorphic_identity=False, properties={
    'rdv': relationship(RendezVous, back_populates='patient'),
    'details': relationship(Details,foreign_keys=details_table.c.patient_id , back_populates='patient', uselist=False )
})
mapper_registry.map_imperatively(Details, details_table, properties={
    'patient': relationship(Patient,foreign_keys=details_table.c.patient_id, back_populates='details'),
    'doctor': relationship(Doctor, foreign_keys=details_table.c.ortho_id, back_populates='patients'),
})
