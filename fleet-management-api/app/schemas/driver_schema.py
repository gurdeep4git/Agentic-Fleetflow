from pydantic import BaseModel
from typing import Optional


class DriverBase(BaseModel):
    name: str
    phone: Optional[str] = None


class DriverCreate(DriverBase):
    pass


class DriverRead(DriverBase):
    id: int

    class Config:
        orm_mode = True


class DriverUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
