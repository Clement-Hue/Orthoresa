"""create email table

Revision ID: ac222cfebf91
Revises: 9b8ec0923f99
Create Date: 2022-06-23 17:02:01.218549

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = 'ac222cfebf91'
down_revision = '9b8ec0923f99'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table('email',
                    sa.Column('id', sa.Integer(), nullable=False),
                    sa.Column('subject', sa.String(length=255), nullable=False),
                    sa.Column('message', sa.Text(), nullable=False),
                    sa.Column('sender_id', sa.Integer(), nullable=False),
                    sa.Column('receiver_id', sa.Integer(), nullable=False),
                    sa.ForeignKeyConstraint(['sender_id'], ['user.id'], ),
                    sa.ForeignKeyConstraint(['receiver_id'], ['user.id'], ),
                    sa.PrimaryKeyConstraint('id'),
                    )


def downgrade():
    op.drop_table('email')
