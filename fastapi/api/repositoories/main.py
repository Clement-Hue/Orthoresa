from datetime import datetime
from os import getenv
from sqlalchemy import create_engine, Column, Integer, String, Boolean, DateTime, Table, ForeignKey, Text
from dotenv import load_dotenv
from sqlalchemy.orm import registry, sessionmaker, Session, relationship

from api.models.absence import Absence
from api.models.rendez_vous import RendezVous
from api.models.user import User, Ortho, Patient

load_dotenv()

engine = create_engine(f"mysql://{getenv('MYSQL_USER')}:"
                       f"{getenv('MYSQL_PASSWORD')}@"
                       f"{getenv('MYSQL_HOST')}/{getenv('MYSQL_DATABASE')}",
                       echo=True, future=True)

SessionLocal = sessionmaker(bind=engine)
db: Session = SessionLocal()
mapper_registry = registry()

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

absence_table = Table(
    'absence',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('debut', DateTime()),
    Column('fin', DateTime()),
    Column('raison', String(50)),
    Column('ortho_id', ForeignKey(user_table.c.id))
)

rdv_table = Table(
    'rendez_vous',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('debut', DateTime()),
    Column('fin', DateTime()),
    Column('commentaire', Text()),
    Column('confirme', Boolean()),
    Column('pris_par', String(10)),
    Column('patient_id', ForeignKey(user_table.c.id))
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

metadata = mapper_registry.metadata
