from typing import List
from ..models.vehicle_model import Vehicle
from ..core.database import SessionLocal
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

def _get_db() -> Session:
    return SessionLocal()


def get_vehicles() -> List[Vehicle]:
    db = _get_db()
    try:
        return db.query(Vehicle).all()

    except SQLAlchemyError as e:
        print(f"Error fetching vehicles: {e}")
        raise

    finally:
        db.close()

