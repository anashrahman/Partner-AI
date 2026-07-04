from sqlalchemy import Column, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.models.base import BaseModel


class Finance(BaseModel):
    __tablename__ = "finances"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    business_id = Column(
        Integer,
        ForeignKey("businesses.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    month = Column(
        String(20),
        nullable=False,
    )

    year = Column(
        Integer,
        nullable=False,
    )

    revenue = Column(
        Float,
        nullable=False,
        default=0,
    )

    expense = Column(
        Float,
        nullable=False,
        default=0,
    )

    profit = Column(
        Float,
        nullable=False,
        default=0,
    )

    business = relationship(
        "Business",
        back_populates="finances",
    )