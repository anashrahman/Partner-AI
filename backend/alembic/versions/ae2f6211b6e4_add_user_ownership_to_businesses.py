"""Add user ownership to businesses

Revision ID: ae2f6211b6e4
Revises: bbfabdfa6373
Create Date: 2026-07-02 18:28:08.838819

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "ae2f6211b6e4"
down_revision: Union[str, Sequence[str], None] = "bbfabdfa6373"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""

    # Step 1: Add nullable column
    op.add_column(
        "businesses",
        sa.Column("user_id", sa.Integer(), nullable=True)
    )

    # Step 2: Create index
    op.create_index(
        op.f("ix_businesses_user_id"),
        "businesses",
        ["user_id"],
        unique=False,
    )

    # Step 3: Create foreign key
    op.create_foreign_key(
        "fk_business_user",
        "businesses",
        "users",
        ["user_id"],
        ["id"],
    )


def downgrade() -> None:
    """Downgrade schema."""

    op.drop_constraint(
        "fk_business_user",
        "businesses",
        type_="foreignkey",
    )

    op.drop_index(
        op.f("ix_businesses_user_id"),
        table_name="businesses",
    )

    op.drop_column(
        "businesses",
        "user_id",
    )