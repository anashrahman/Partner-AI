from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.models.base import BaseModel


class Business(BaseModel):
    __tablename__ = "businesses"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    owner_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    business_name = Column(
        String(255),
        nullable=False,
    )

    industry = Column(
        String(255),
        nullable=False,
    )

    country = Column(
        String(100),
        nullable=False,
    )

    currency = Column(
        String(20),
        nullable=False,
    )

    owner = relationship(
        "User",
        back_populates="businesses",
    )

    finances = relationship(
        "Finance",
        back_populates="business",
        cascade="all, delete-orphan",
    )