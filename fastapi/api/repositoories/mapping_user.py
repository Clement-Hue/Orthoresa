from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Table
from sqlalchemy.orm import relationship

from api.models.absence import Absence
from api.models.rendez_vous import RendezVous
from api.models.user import User, Ortho, Patient
from api.repositoories.registry import mapper_registry
from api.repositoories.mapping_events import absence_table, rdv_table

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

mapper_registry.map_imperatively(User, user_table, properties={
    'subscription_date': user_table.c.date_inscription,
    'lastname': user_table.c.nom,
    'firstname': user_table.c.prenom,
    'phone_number': user_table.c.numero_tel,
}, polymorphic_on=user_table.c.is_ortho)

mapper_registry.map_imperatively(Absence, absence_table, properties={
    'start': absence_table.c.debut,
    'end': absence_table.c.fin,
    'reason': absence_table.c.raison,
    'ortho': relationship(Ortho, back_populates='absences')
})
mapper_registry.map_imperatively(RendezVous, rdv_table, properties={
    'start': rdv_table.c.debut,
    'end': rdv_table.c.fin,
    'comment': rdv_table.c.commentaire,
    'confirm': rdv_table.c.confirme,
    'take_by': rdv_table.c.pris_par,
    'patient': relationship(Patient, back_populates='rdv')
})
mapper_registry.map_imperatively(Ortho, inherits=User, polymorphic_identity=True, properties={
    'absences': relationship(Absence, back_populates='ortho')
})
mapper_registry.map_imperatively(Patient, inherits=User, polymorphic_identity=False, properties={
    'rdv': relationship(RendezVous, back_populates='patient')
})
