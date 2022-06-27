"""patient doctor many to many

Revision ID: a370bcdafc72
Revises: ac222cfebf91
Create Date: 2022-06-25 19:36:52.899971

"""
from alembic import op

# revision identifiers, used by Alembic.
from sqlalchemy.util.compat import contextmanager

revision = 'a370bcdafc72'
down_revision = 'ac222cfebf91'
branch_labels = None
depends_on = None


@contextmanager
def without_fk_constraint():
    op.execute("SET FOREIGN_KEY_CHECKS=0")
    yield
    op.execute("SET FOREIGN_KEY_CHECKS=1")


def upgrade():
    with without_fk_constraint():
        op.execute("ALTER TABLE patient_details DROP PRIMARY KEY")
        op.execute("ALTER TABLE patient_details ADD PRIMARY KEY (patient_id, doctor_id)")


def downgrade():
    with without_fk_constraint():
        op.execute("ALTER TABLE patient_details DROP PRIMARY KEY")
        op.execute("ALTER TABLE patient_details ADD PRIMARY KEY (patient_id)")
