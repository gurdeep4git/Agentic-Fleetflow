from datetime import date
from pydantic import BaseModel, ConfigDict

class VehicleResponse(BaseModel):
    id: int
    registrationNumber: str
    make: str
    capacity: int
    model: str
    vehicleType: str
    purchaseDate: date
    status: str
    notes: str

    model_config = ConfigDict(from_attributes=True)


class VehicleListResponse(BaseModel):
    vehicles: list[VehicleResponse]
    total: int