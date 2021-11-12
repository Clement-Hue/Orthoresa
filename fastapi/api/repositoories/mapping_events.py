from sqlalchemy import Table, Column, Integer, DateTime, String, ForeignKey, \
    Text, Boolean

from api.repositoories.registry import mapper_registry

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