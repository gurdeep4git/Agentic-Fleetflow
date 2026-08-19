from fastapi import APIRouter, HTTPException
from app.schemas.vehicle_schema import VehicleListResponse
from app.services.vehicle_service import get_vehicles

router = APIRouter(prefix="/vehicles", tags=["vehicles"])

@router.get("", response_model=VehicleListResponse)
def list_vehicles():
    try:
        vehicles = get_vehicles()
        return {
            "vehicles": [
                {
                    "id": vehicle.id,
                    "registrationNumber": vehicle.registration_number,
                    "make": vehicle.make,
                    "capacity": vehicle.capacity,
                    "model": vehicle.model,
                    "vehicleType": vehicle.vehicle_type,
                    "purchaseDate": vehicle.purchase_date,
                    "status": vehicle.status,
                    "notes": vehicle.notes,
                }
                for vehicle in vehicles
            ],
            "total": len(vehicles),
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to fetch vehicles"
        )

