from typing import List
from ..models.driver_model import Driver
from ..schemas.driver_schema import DriverCreate
from ..core.database import SessionLocal

def _get_db():
    return SessionLocal()


def get_drivers() -> List[Driver]:
    db = _get_db()
    try:
        return db.query(Driver).all()
    finally:
        db.close()


def get_driver(driver_id: int):
    db = _get_db()
    try:
        return db.query(Driver).filter(Driver.id == driver_id).first()
    finally:
        db.close()


def create_driver(payload: DriverCreate):
    db = _get_db()
    try:
        d = Driver(**payload.dict())
        db.add(d)
        db.commit()
        db.refresh(d)
        return d
    finally:
        db.close()
