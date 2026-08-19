from datetime import date
from decimal import Decimal
from sqlalchemy import func
from app.core.database import SessionLocal
from app.models.trip_model import Trip
from app.models.trip_expense_model import TripExpense


def get_monthly_profit() -> dict:
    """
    Calculate the current month's revenue, expenses and profit.
    """

    db = SessionLocal()

    try:
        today = date.today()

        start_of_month = today.replace(day=1)

        if today.month == 12:
            start_of_next_month = date(
                today.year + 1,
                1,
                1
            )
        else:
            start_of_next_month = date(
                today.year,
                today.month + 1,
                1
            )

        # --------------------------------
        # Calculate revenue
        # --------------------------------

        revenue = (
            db.query(
                func.coalesce(
                    func.sum(Trip.fare),
                    0
                )
            )
            .filter(
                Trip.trip_date >= start_of_month,
                Trip.trip_date < start_of_next_month
            )
            .scalar()
        )

        # --------------------------------
        # Calculate expenses
        # --------------------------------

        expenses = (
            db.query(
                func.coalesce(
                    func.sum(TripExpense.amount),
                    0
                )
            )
            .join(
                Trip,
                TripExpense.trip_id == Trip.id
            )
            .filter(
                Trip.trip_date >= start_of_month,
                Trip.trip_date < start_of_next_month
            )
            .scalar()
        )

        revenue = Decimal(revenue or 0)
        expenses = Decimal(expenses or 0)

        profit = revenue - expenses

        return {
            "month": start_of_month.strftime("%B %Y"),
            "revenue": float(revenue),
            "expenses": float(expenses),
            "profit": float(profit)
        }

    finally:
        db.close()