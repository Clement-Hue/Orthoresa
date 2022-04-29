from datetime import datetime

import pytz
from sqlalchemy import Column, Integer, String, Boolean, Table, ForeignKey
from sqlalchemy.orm import relationship

from app.modules.events.absence.models import Absence
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.models import User
from app.modules.user.patient.models import Patient, Details
from app.persistences.orm.registry import mapper_registry
from app.persistences.orm.types import Duration, TZDateTime

user_table = Table(
    'user',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('password', String(128)),
    Column('nom', String(20), nullable=False),
    Column('prenom', String(20), nullable=False),
    Column('numero_tel', String(10)),
    Column('email', String(255), unique=True, nullable=False),
    Column('is_active', Boolean(), nullable=False),
    Column('is_doctor', Boolean(), nullable=False, default=False),
    Column('is_admin', Boolean(), default=False),
    Column('reception_mail', Boolean(), default=True, nullable=False),
    Column('date_inscription', TZDateTime(), default=datetime.now(tz=pytz.UTC)),
    Column('last_login', TZDateTime()),
)

details_table = Table(
    'patient_details',
    mapper_registry.metadata,
    Column('prenom', String(100)),
    Column('nom', String(100)),
    Column('rdv_duration', Duration()),
    Column('doctor_id', ForeignKey('user.id')),
    Column('patient_id', ForeignKey('user.id'), primary_key=True)
)

mapper_registry.map_imperatively(User, user_table, properties={
    'subscription_date': user_table.c.date_inscription,
    '_lastname': user_table.c.nom,
    '_firstname': user_table.c.prenom,
    '_email': user_table.c.email,
    'phone_number': user_table.c.numero_tel,
}, polymorphic_on=user_table.c.is_doctor)

mapper_registry.map_imperatively(Doctor, inherits=User, polymorphic_identity=True, properties={
    'absences': relationship(Absence, back_populates='doctor', cascade="save-update,merge,delete"),
    'setting': relationship(Setting, back_populates='doctor', uselist=False,
                            cascade="save-update,merge,delete"),
    'patients': relationship(Details, foreign_keys=details_table.c.doctor_id, back_populates='doctor'),
    'rdv': relationship(RendezVous, secondary=details_table,
                        viewonly=True,
                        primaryjoin='Doctor.id == Details.doctor_id',
                        secondaryjoin='RendezVous.patient_id == Details.patient_id')
})

mapper_registry.map_imperatively(Patient, inherits=User, polymorphic_identity=False, properties={
    'rdv': relationship(RendezVous, back_populates='patient'),
    'details': relationship(Details, foreign_keys=details_table.c.patient_id, back_populates='patient', uselist=False,
                            cascade="save-update,merge,delete")
})

mapper_registry.map_imperatively(Details, details_table, properties={
    'patient': relationship(Patient, foreign_keys=details_table.c.patient_id, back_populates='details'),
    'doctor': relationship(Doctor, foreign_keys=details_table.c.doctor_id, back_populates='patients'),
    "_firstname": details_table.c.prenom,
    "_lastname": details_table.c.nom,
})
