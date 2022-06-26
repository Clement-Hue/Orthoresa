from sqlalchemy import Table, Column, Integer, Time, Boolean, ForeignKey
from sqlalchemy.orm import relationship, composite

from app.modules.user.doctor.models import DaysSetting, Doctor, Setting, Schedule
from app.persistences.orm import mapper_registry
from .mapping_user import user_table

schedule_table = Table(
    'horaire',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('jour_on_off', Boolean(), nullable=False),
    Column('debut_jour', Time(), nullable=False),
    Column('fin_jour', Time(), nullable=False),
    Column('debut_pause_midi', Time(), nullable=False),
    Column('fin_pause_midi', Time(), nullable=False),
)

setting_table = Table(
    'parametre',
    mapper_registry.metadata,
    Column('nb_semaine_ouverte_rdv', Integer(), nullable=False),
    Column('doctor_id', ForeignKey(user_table.c.id), primary_key=True),
    Column('lundi_id', ForeignKey(schedule_table.c.id), nullable=False),
    Column('mardi_id', ForeignKey(schedule_table.c.id), nullable=False),
    Column('mercredi_id', ForeignKey(schedule_table.c.id), nullable=False),
    Column('jeudi_id', ForeignKey(schedule_table.c.id), nullable=False),
    Column('vendredi_id', ForeignKey(schedule_table.c.id), nullable=False),
    Column('samedi_id', ForeignKey(schedule_table.c.id), nullable=False),
)

mapper_registry.map_imperatively(Schedule, schedule_table, properties={
    'activate': schedule_table.c.jour_on_off,
    'start': schedule_table.c.debut_jour,
    'end': schedule_table.c.fin_jour,
    'start_break': schedule_table.c.debut_pause_midi,
    'end_break': schedule_table.c.fin_pause_midi
})

mapper_registry.map_imperatively(Setting, setting_table, properties={
    'nb_open_week': setting_table.c.nb_semaine_ouverte_rdv,
    'monday': relationship(Schedule, foreign_keys=setting_table.c.lundi_id, cascade="save-update,merge,delete"),
    'tuesday': relationship(Schedule, foreign_keys=setting_table.c.mardi_id, cascade="save-update,merge,delete"),
    'wednesday': relationship(Schedule, foreign_keys=setting_table.c.mercredi_id, cascade="save-update,merge,delete"),
    'thursday': relationship(Schedule, foreign_keys=setting_table.c.jeudi_id, cascade="save-update,merge,delete"),
    'friday': relationship(Schedule, foreign_keys=setting_table.c.vendredi_id, cascade="save-update,merge,delete"),
    'saturday': relationship(Schedule, foreign_keys=setting_table.c.samedi_id, cascade="save-update,merge,delete"),
    'doctor': relationship(Doctor, back_populates='setting'),
    "days": composite(DaysSetting, "monday", "tuesday", "wednesday", "thursday", "friday",
                      "saturday")
})
