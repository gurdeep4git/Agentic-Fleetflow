from datetime import date
from typing import List, TYPE_CHECKING
from sqlalchemy import Date, Integer, String, func, ForeignKey, Numeric
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

if TYPE_CHECKING:
    from app.models.trip_expense_model import TripExpense

class Trip(Base):
    __tablename__ = "trips"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    trip_date: Mapped[date] = mapped_column(Date, nullable=False)

    vehicle_id: Mapped[int] = mapped_column(
        ForeignKey("vehicles.id"),
        nullable=False
    )

    driver_id: Mapped[int] = mapped_column(
        ForeignKey("drivers.id"),
        nullable=False
    )

    client_id: Mapped[int] = mapped_column(
        ForeignKey("clients.id"),
        nullable=False
    )

    pickup_location: Mapped[str] = mapped_column(String(255), nullable=False)

    destination: Mapped[str] = mapped_column(String(255), nullable=False)

    fare: Mapped[float] = mapped_column(Numeric(12, 2), nullable=False)

    distance: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)

    status: Mapped[str] = mapped_column(String(50), nullable=False)

    notes: Mapped[str | None] = mapped_column(String(500), nullable=True)

    # Relationships
    vehicle: Mapped["Vehicle"] = relationship(
        "Vehicle",
        back_populates="trips"
    )

    driver: Mapped["Driver"] = relationship(
        "Driver",
        back_populates="trips"
    )

    client: Mapped["Client"] = relationship(
        "Client",
        back_populates="trips"
    )  
     
    expenses: Mapped[List["TripExpense"]] = relationship(
        "TripExpense",
        back_populates="trip",
        cascade="all, delete-orphan"
    )



