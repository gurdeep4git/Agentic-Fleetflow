from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class TripBase(BaseModel):
    vehicle_id: int
    driver_id: int
    client_id: Optional[int] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    status: Optional[str] = "scheduled"


class TripCreate(TripBase):
    pass


class TripRead(TripBase):
    id: int

    class Config:
        orm_mode = True


class TripUpdate(BaseModel):
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    status: Optional[str] = None
