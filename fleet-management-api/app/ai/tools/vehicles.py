from typing import List
from app.models.vehicle_model import Vehicle
from app.core.database import SessionLocal
from sqlalchemy.exc import SQLAlchemyError


def _serialize_vehicle(vehicle: Vehicle) -> dict:
    return {
        "id": vehicle.id,
        "registrationNumber": vehicle.registration_number,
        "make": vehicle.make,
        "capacity": vehicle.capacity,
        "model": vehicle.model,
        "vehicleType": vehicle.vehicle_type,
        "purchaseDate": vehicle.purchase_date.isoformat() if vehicle.purchase_date else None,
        "status": vehicle.status,
        "notes": vehicle.notes,
    }


def get_all_vehicles() -> List[dict]:
    db = SessionLocal()

    try:
        vehicles = db.query(Vehicle).all()
        return [_serialize_vehicle(vehicle) for vehicle in vehicles]

    except SQLAlchemyError as e:
        print(f"Error fetching vehicles: {e}")
        raise

    finally:
        db.close()
