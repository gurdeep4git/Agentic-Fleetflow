from http.client import HTTPException
from typing import Any, List
from app.models.vehicle_model import Vehicle
from app.schemas.vehicle_schema import VehicleResponse
from app.core.database import SessionLocal
from sqlalchemy.exc import SQLAlchemyError
from datetime import date
from sqlalchemy import func
from app.models.trip_model import Trip
from app.models.trip_expense_model import TripExpense
from app.models.vehicle_model import Vehicle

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

def get_all_vehicles():

    db = SessionLocal()

    try:
        vehicles = db.query(Vehicle).all()

        rows = [
            _serialize_vehicle(vehicle)
            for vehicle in vehicles
        ]

        return {
            "title": "Vehicles",
            "columns": list(rows[0].keys()) if rows else [],
            "rows": rows
        }

    finally:
        db.close()

def search_vehicles(
    registration_number=None,
    status=None,
    vehicle_type=None,
    make=None,
    min_capacity=None,
    max_capacity=None
):
    try:
        db = SessionLocal()

        query = db.query(Vehicle)

        if registration_number:
            query = query.filter(
                Vehicle.registration_number == registration_number
            )

        if status:
            query = query.filter(
                Vehicle.status == status
            )

        if vehicle_type:
            query = query.filter(
                Vehicle.vehicle_type == vehicle_type
            )

        if make:
            query = query.filter(
                Vehicle.make == make
            )

        if min_capacity is not None:
            query = query.filter(
                Vehicle.capacity >= min_capacity
            )

        if max_capacity is not None:
            query = query.filter(
                Vehicle.capacity <= max_capacity
            )

        vehicles = query.all()        
        return [_serialize_vehicle(vehicle) for vehicle in vehicles]

    except SQLAlchemyError as e:
            print(f"Error: {e}")
            raise
    
    finally:
        db.close()

def get_vehicle_details(registration_number: str):
    try:
        db = SessionLocal()
        vehicle = (
            db.query(Vehicle)
            .filter(Vehicle.registration_number == registration_number)
            .first()
        )

        if not vehicle:
            return {
                "error": f"Vehicle with registration number '{registration_number}' not found"
            }

        vehicle_response = VehicleResponse.model_validate(vehicle)        
        return vehicle_response.model_dump(mode="json",by_alias=True)

    except SQLAlchemyError as e:
                print(f"Error: {e}")
                raise
        
    finally:
        db.close()