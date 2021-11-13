from sqlalchemy import Table, Column, Integer, DateTime, String, ForeignKey, \
    Text, Boolean
from sqlalchemy.orm import relationship

from api.models import Absence, RendezVous, Ortho, Patient
from api.repositoories.orm.mapping_user import details_table
from api.repositoories.orm.registry import mapper_registry

absence_table = Table(
    'absence',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('debut', DateTime()),
    Column('fin', DateTime()),
    Column('raison', String(50)),
    Column('ortho_id', ForeignKey('user.id'))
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
    Column('patient_id', ForeignKey('user.id'))
)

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
    'patient': relationship(Patient, back_populates='rdv'),
    'ortho': relationship(Ortho, secondary=details_table, uselist=False,
                          overlaps='ortho, patients',
                    primaryjoin='RendezVous.patient_id == Details.patient_id', secondaryjoin='Details.ortho_id == Ortho.id'
                 )
})
