"""change Ortho to Doctor 'pris_par' column

Revision ID: 322cab1ec627
Revises: 
Create Date: 2021-11-27 00:14:26.598460

"""
from alembic import op

# revision identifiers, used by Alembic.
revision = '322cab1ec627'
down_revision = '7f4c455919e6'
branch_labels = None
depends_on = None


def upgrade():
    op.execute("UPDATE rendez_vous SET pris_par = 'Doctor' WHERE pris_par = 'Ortho'")


def downgrade():
    op.execute("UPDATE rendez_vous SET pris_par = 'Ortho' WHERE pris_par = 'Doctor'")
