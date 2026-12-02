"""add the optional object of a task

A task could be tied to a folder and to instruments, but not to the object those instruments
belong to. The object is a property of an instrument (``equipment.object_name``), so a task that
is about the object as a whole had nowhere to record it. The column is nullable: existing tasks
keep working, and a task without an explicit object can still derive one from its instruments.

Revision ID: 0067
Revises: 0066
Create Date: 2026-12-02

"""

from __future__ import annotations

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision = "0067"
down_revision = "0066"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("tasks", sa.Column("object_name", sa.String(length=255), nullable=True))
    op.create_index("ix_tasks_object_name", "tasks", ["object_name"])


def downgrade() -> None:
    op.drop_index("ix_tasks_object_name", table_name="tasks")
    op.drop_column("tasks", "object_name")
