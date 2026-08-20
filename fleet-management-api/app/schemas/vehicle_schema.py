from datetime import date
from pydantic import BaseModel, ConfigDict, AliasGenerator

def to_camel(string: str) -> str:
    parts = string.split("_")
    return parts[0] + "".join(word.capitalize() for word in parts[1:])

class VehicleResponse(BaseModel):
    id: int
    registration_number: str
    make: str
    capacity: int
    model: str
    vehicle_type: str
    purchase_date: date
    status: str
    notes: str | None = None

    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=AliasGenerator(
            serialization_alias=to_camel,
        ),
        populate_by_name=True,
    )

class VehicleListResponse(BaseModel):
    vehicles: list[VehicleResponse]
    total: int