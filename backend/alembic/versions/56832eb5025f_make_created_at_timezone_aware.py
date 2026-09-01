"""make created_at timezone aware

Revision ID: 56832eb5025f
Revises: 07f8f2970e9e
Create Date: 2026-08-30 01:19:54.418703

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '56832eb5025f'
down_revision: Union[str, Sequence[str], None] = '07f8f2970e9e'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
