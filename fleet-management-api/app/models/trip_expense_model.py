from datetime import date
from typing import TYPE_CHECKING

from sqlalchemy import Date, Integer, String, ForeignKey, Numeric
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

if TYPE_CHECKING:
    from app.models.trip_model import Trip

class TripExpense(Base):
    __tablename__ = "trip_expenses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    trip_id: Mapped[int] = mapped_column(
        ForeignKey("trips.id"),
        nullable=False,
        index=True
    )

    category: Mapped[str] = mapped_column(String(50), nullable=False)

    amount: Mapped[float] = mapped_column(Numeric(12, 2), nullable=False)

    description: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True
    )

    trip: Mapped["Trip"] = relationship(
        "Trip",
        back_populates="expenses"
    )