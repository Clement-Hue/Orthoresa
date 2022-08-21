from sqlalchemy import Table, Column, Integer, String, Text, DateTime

from app.persistence.orm import mapper_registry

logging_table = Table(
    'logging',
    mapper_registry.metadata,
    Column('id', Integer(), nullable=False, primary_key=True),
    Column('name', String(255), nullable=False),
    Column('level', String(10), nullable=False),
    Column('message', Text(), nullable=False),
    Column('datetime', DateTime(), nullable=False),
    Column('function', String(200), nullable=False),
    Column('line', Integer(), nullable=False),
)
