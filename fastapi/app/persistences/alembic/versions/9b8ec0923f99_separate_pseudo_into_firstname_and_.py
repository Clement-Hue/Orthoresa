"""separate pseudo into firstname and lastname

Revision ID: 9b8ec0923f99
Revises: 322cab1ec627
Create Date: 2022-04-18 20:53:36.259456

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '9b8ec0923f99'
down_revision = '322cab1ec627'
branch_labels = None
depends_on = None


def upgrade():
    op.execute("ALTER TABLE patient_details  ADD COLUMN IF NOT EXISTS  prenom VARCHAR(100)")
    op.execute("ALTER TABLE patient_details  ADD COLUMN IF NOT EXISTS  nom VARCHAR(100)")
    op.execute(""" 
    UPDATE patient_details SET prenom = SUBSTRING_INDEX(pseudo, ' ', 1),
                               nom = SUBSTRING_INDEX(pseudo, ' ', -1)
               """)
    op.execute("ALTER TABLE patient_details  DROP COLUMN IF EXISTS  pseudo")


def downgrade():
    op.execute("ALTER TABLE patient_details  ADD COLUMN IF NOT EXISTS  pseudo VARCHAR(255) FIRST")
    op.execute(" UPDATE patient_details SET pseudo = CONCAT(prenom, ' ', nom) ")
    op.execute("ALTER TABLE patient_details  DROP COLUMN IF EXISTS  prenom")
    op.execute("ALTER TABLE patient_details  DROP COLUMN IF EXISTS  nom")
