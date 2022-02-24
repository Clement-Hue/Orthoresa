from sqlalchemy import Table, Column, Integer, String, ForeignKey, \
    Text, Boolean, Enum
from sqlalchemy.orm import relationship, composite

from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient
from app.persistences.orm.mappings.mapping_user import details_table
from app.persistences.orm.registry import mapper_registry
from app.persistences.orm.types import TZDateTime

absence_table = Table(
    'absence',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('debut', TZDateTime(), nullable=False, index=True),
    Column('fin', TZDateTime(), nullable=False, index=True),
    Column('raison', String(50)),
    Column('doctor_id', ForeignKey('user.id'), nullable=False)
)
rdv_table = Table(
    'rendez_vous',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('debut', TZDateTime(), nullable=False, index=True),
    Column('fin', TZDateTime(), nullable=False, index=True),
    Column('commentaire', Text()),
    Column('confirme', Boolean(), nullable=False),
    Column('pris_par', Enum(UserType), nullable=False),
    Column('patient_id', ForeignKey('user.id'))
)

mapper_registry.map_imperatively(Absence, absence_table, properties={
    "_period": composite(Period, absence_table.c.debut, absence_table.c.fin),
    'reason': absence_table.c.raison,
    'doctor': relationship(Doctor, back_populates='absences')
})

mapper_registry.map_imperatively(RendezVous, rdv_table, properties={
    "_period": composite(Period, rdv_table.c.debut, rdv_table.c.fin),
    'comment': rdv_table.c.commentaire,
    '_confirm': rdv_table.c.confirme,
    'take_by': rdv_table.c.pris_par,
    'patient': relationship(Patient, back_populates='rdv'),
    'doctor': relationship(Doctor, secondary=details_table, uselist=False,
                           viewonly=True,
                           primaryjoin='RendezVous.patient_id == Details.patient_id',
                           secondaryjoin='Details.doctor_id == Doctor.id'
                           )
})
