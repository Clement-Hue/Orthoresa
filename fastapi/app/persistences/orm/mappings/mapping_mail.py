from sqlalchemy import Table, Column, Integer, ForeignKey, String, Text

from app.modules.mail.models import Mail
from app.modules.user.models import User
from app.persistences.orm import mapper_registry
from sqlalchemy.orm import relationship

mail_table = Table(
    'email',
    mapper_registry.metadata,
    Column('id', Integer, primary_key=True),
    Column('subject', String(255), nullable=False),
    Column('message', Text(), nullable=False),
    Column('sender_id', ForeignKey("user.id")),
    Column('receiver_id', ForeignKey("user.id"))
)


mapper_registry.map_imperatively(Mail, mail_table, properties={
    'sender': relationship(User, foreign_keys=mail_table.c.sender_id),
    'receiver': relationship(User, foreign_keys=mail_table.c.receiver_id)
})
