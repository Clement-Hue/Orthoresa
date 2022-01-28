"""change is_ortho to is_dcotor

Revision ID: 7f4c455919e6
Revises: 322cab1ec627
Create Date: 2022-01-27 14:31:13.422303

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '7f4c455919e6'
down_revision = '322cab1ec627'
branch_labels = None
depends_on = None


def upgrade():
    op.execute("ALTER TABLE parametre RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE patient_details RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE absence RENAME COLUMN ortho_id TO doctor_id;")
    op.execute("ALTER TABLE user RENAME COLUMN is_ortho TO is_doctor;")


def downgrade():
    op.execute("ALTER TABLE parametre RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE patient_details RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE absence RENAME COLUMN doctor_id TO ortho_id;")
    op.execute("ALTER TABLE user RENAME COLUMN is_doctor TO is_ortho;")
