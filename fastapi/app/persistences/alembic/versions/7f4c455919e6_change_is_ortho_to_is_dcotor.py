"""change is_ortho to is_dcotor

Revision ID: 7f4c455919e6
Revises: 322cab1ec627
Create Date: 2022-01-27 14:31:13.422303

"""
from alembic import op


# revision identifiers, used by Alembic.
revision = '7f4c455919e6'
down_revision = 'f5e98e086b1e'
branch_labels = None
depends_on = None


def upgrade():
    op.execute("ALTER TABLE parametre CHANGE COLUMN IF EXISTS ortho_id  doctor_id int(11) not NULL;")
    op.execute("ALTER TABLE patient_details CHANGE COLUMN IF EXISTS ortho_id  doctor_id int(11) not NULL;")
    op.execute("ALTER TABLE absence CHANGE COLUMN IF EXISTS ortho_id  doctor_id int(11) not NULL;")
    op.execute("ALTER TABLE user CHANGE COLUMN IF EXISTS is_ortho  is_doctor int(11) not NULL;")


def downgrade():
    op.execute("ALTER TABLE parametre CHANGE COLUMN IF EXISTS doctor_id  ortho_id int(11) not NULL;")
    op.execute("ALTER TABLE patient_details CHANGE COLUMN IF EXISTS doctor_id  ortho_id int(11) not NULL;")
    op.execute("ALTER TABLE absence CHANGE COLUMN IF EXISTS doctor_id  ortho_id int(11) not NULL;")
    op.execute("ALTER TABLE user CHANGE COLUMN IF EXISTS is_doctor  is_ortho int(11) not NULL;")
