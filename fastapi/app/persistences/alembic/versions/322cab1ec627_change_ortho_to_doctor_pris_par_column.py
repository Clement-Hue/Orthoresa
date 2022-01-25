"""change Ortho to Doctor 'pris_par' column

Revision ID: 322cab1ec627
Revises: 
Create Date: 2021-11-27 00:14:26.598460

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '322cab1ec627'
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.execute("UPDATE rendez_vous SET pris_par = 'Doctor' WHERE pris_par = 'Ortho'")
    op.execute("ALTER TABLE parametre RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE patient_details RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE absence RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE user RENAME COLUMN is_ortho TO is_doctor;")


def downgrade():
    op.execute("UPDATE rendez_vous SET pris_par = 'Ortho' WHERE pris_par = 'Doctor'")
    op.execute("ALTER TABLE parametre RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE patient_details RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE absence RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE user RENAME COLUMN is_doctor TO is_ortho;")
