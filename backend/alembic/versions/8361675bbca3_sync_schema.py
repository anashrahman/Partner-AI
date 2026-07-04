"""sync schema

Revision ID: 8361675bbca3
Revises: ae2f6211b6e4
Create Date: 2026-07-03 00:17:56.967992
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers
revision: str = "8361675bbca3"
down_revision: Union[str, Sequence[str], None] = "ae2f6211b6e4"
branch_labels = None
depends_on = None


def upgrade() -> None:
    """Upgrade schema."""

    with op.batch_alter_table("businesses", schema=None) as batch_op:

        batch_op.add_column(
            sa.Column("owner_id", sa.Integer(), nullable=True)
        )

        batch_op.add_column(
            sa.Column("industry", sa.String(length=255), nullable=True)
        )

        batch_op.add_column(
            sa.Column("country", sa.String(length=100), nullable=True)
        )

        batch_op.add_column(
            sa.Column("currency", sa.String(length=20), nullable=True)
        )

        batch_op.add_column(
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                server_default=sa.text("(CURRENT_TIMESTAMP)"),
                nullable=False,
            )
        )

        batch_op.add_column(
            sa.Column(
                "updated_at",
                sa.DateTime(timezone=True),
                server_default=sa.text("(CURRENT_TIMESTAMP)"),
                nullable=False,
            )
        )

        # SQLite safe
        try:
            batch_op.drop_index("ix_businesses_user_id")
        except Exception:
            pass

        # SQLite doesn't support unnamed FK dropping properly.
        # Skip old FK removal.

        batch_op.create_foreign_key(
            "fk_business_owner",
            "users",
            ["owner_id"],
            ["id"],
        )

        batch_op.drop_column("employees")
        batch_op.drop_column("monthly_expense")
        batch_op.drop_column("business_age")
        batch_op.drop_column("instagram")
        batch_op.drop_column("user_id")
        batch_op.drop_column("business_type")
        batch_op.drop_column("city")
        batch_op.drop_column("budget")
        batch_op.drop_column("monthly_revenue")
        batch_op.drop_column("website")
        batch_op.drop_column("youtube")

    with op.batch_alter_table("users", schema=None) as batch_op:

        batch_op.add_column(
            sa.Column("password_hash", sa.String(length=255), nullable=True)
        )

        batch_op.add_column(
            sa.Column("is_active", sa.Boolean(), server_default=sa.true())
        )

        batch_op.add_column(
            sa.Column("is_superuser", sa.Boolean(), server_default=sa.false())
        )

        batch_op.add_column(
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                server_default=sa.text("(CURRENT_TIMESTAMP)"),
                nullable=False,
            )
        )

        batch_op.add_column(
            sa.Column(
                "updated_at",
                sa.DateTime(timezone=True),
                server_default=sa.text("(CURRENT_TIMESTAMP)"),
                nullable=False,
            )
        )

        batch_op.drop_column("password")


def downgrade() -> None:
    """Downgrade schema."""

    with op.batch_alter_table("users", schema=None) as batch_op:

        batch_op.add_column(
            sa.Column("password", sa.String(), nullable=False)
        )

        batch_op.drop_column("updated_at")
        batch_op.drop_column("created_at")
        batch_op.drop_column("is_superuser")
        batch_op.drop_column("is_active")
        batch_op.drop_column("password_hash")

    with op.batch_alter_table("businesses", schema=None) as batch_op:

        batch_op.add_column(sa.Column("youtube", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("website", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("monthly_revenue", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("budget", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("city", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("business_type", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("user_id", sa.Integer(), nullable=True))
        batch_op.add_column(sa.Column("instagram", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("business_age", sa.Integer(), nullable=True))
        batch_op.add_column(sa.Column("monthly_expense", sa.String(), nullable=True))
        batch_op.add_column(sa.Column("employees", sa.Integer(), nullable=True))

        batch_op.drop_constraint(
            "fk_business_owner",
            type_="foreignkey",
        )

        batch_op.create_foreign_key(
            "fk_business_user",
            "users",
            ["user_id"],
            ["id"],
        )

        batch_op.create_index(
            "ix_businesses_user_id",
            ["user_id"],
            unique=False,
        )

        batch_op.drop_column("updated_at")
        batch_op.drop_column("created_at")
        batch_op.drop_column("currency")
        batch_op.drop_column("country")
        batch_op.drop_column("industry")
        batch_op.drop_column("owner_id")