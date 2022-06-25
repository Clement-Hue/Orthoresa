"""add doctor attribute to rendez_vous table

Revision ID: f093ec447f0b
Revises: a370bcdafc72
Create Date: 2022-06-25 20:04:07.901286

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'f093ec447f0b'
down_revision = 'a370bcdafc72'
branch_labels = None
depends_on = None


def upgrade():
    op.execute("ALTER TABLE rendez_vous ADD COLUMN IF NOT EXISTS doctor_id INT(11) NOT NULL")
    op.execute("UPDATE rendez_vous r SET r.doctor_id  = ("
               "SELECT d.doctor_id FROM patient_details d WHERE "
               "d.patient_id = r.patient_id)")
    op.execute("ALTER TABLE rendez_vous ADD CONSTRAINT rendez_vous_ibfk_2 "
               "FOREIGN KEY (doctor_id) REFERENCES user(id)")


def downgrade():
    op.execute("ALTER TABLE rendez_vous DROP FOREIGN KEY IF EXISTS rendez_vous_ibfk_2")
    op.execute("ALTER TABLE rendez_vous DROP COLUMN IF EXISTS doctor_id")
