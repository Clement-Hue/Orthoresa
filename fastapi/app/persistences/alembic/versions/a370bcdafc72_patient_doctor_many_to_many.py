"""patient doctor many to many

Revision ID: a370bcdafc72
Revises: ac222cfebf91
Create Date: 2022-06-25 19:36:52.899971

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'a370bcdafc72'
down_revision = 'ac222cfebf91'
branch_labels = None
depends_on = None

def _drop_keys():
    op.execute("ALTER TABLE patient_details DROP FOREIGN KEY IF EXISTS patient_details_ibfk_1")
    op.execute("ALTER TABLE patient_details DROP FOREIGN KEY IF EXISTS patient_details_ibfk_2")
    op.execute("ALTER TABLE patient_details DROP PRIMARY KEY")

def _add_foreign_keys():
    op.execute("ALTER TABLE patient_details ADD CONSTRAINT patient_details_ibfk_1 "
               "FOREIGN KEY (patient_id) REFERENCES user(id)")
    op.execute("ALTER TABLE patient_details ADD CONSTRAINT patient_details_ibfk_2 "
               "FOREIGN KEY (doctor_id) REFERENCES user(id)")

def upgrade():
    _drop_keys()
    op.execute("ALTER TABLE patient_details ADD PRIMARY KEY (patient_id, doctor_id)")
    _add_foreign_keys()


def downgrade():
    _drop_keys()
    op.execute("ALTER TABLE patient_details ADD PRIMARY KEY (patient_id)")
    _add_foreign_keys()
