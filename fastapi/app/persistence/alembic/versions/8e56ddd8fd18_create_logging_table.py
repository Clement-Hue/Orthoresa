"""create_logging_table

Revision ID: 8e56ddd8fd18
Revises: f093ec447f0b
Create Date: 2022-08-21 23:18:47.695203

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '8e56ddd8fd18'
down_revision = 'f093ec447f0b'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table('logging',
                    sa.Column('id', sa.Integer(), nullable=False),
                    sa.Column('name', sa.String(255), nullable=False),
                    sa.Column('level', sa.String(10), nullable=False),
                    sa.Column('message', sa.Text(), nullable=False),
                    sa.Column('datetime', sa.DateTime(), nullable=False),
                    sa.Column('function', sa.String(200), nullable=False),
                    sa.Column('line', sa.Integer(), nullable=False),
                    sa.PrimaryKeyConstraint('id'),
                    )


def downgrade():
    op.drop_table('logging')
