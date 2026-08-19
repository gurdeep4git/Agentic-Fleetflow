from typing import List
from ..models.trip_model import Trip
from ..schemas.trip_schema import TripCreate
from ..core.database import SessionLocal

def _get_db():
    return SessionLocal()


def get_trips() -> List[Trip]:
    db = _get_db()
    try:
        return db.query(Trip).all()
    finally:
        db.close()


def get_trip(trip_id: int):
    db = _get_db()
    try:
        return db.query(Trip).filter(Trip.id == trip_id).first()
    finally:
        db.close()


def create_trip(payload: TripCreate):
    db = _get_db()
    try:
        t = Trip(**payload.dict())
        db.add(t)
        db.commit()
        db.refresh(t)
        return t
    finally:
        db.close()
