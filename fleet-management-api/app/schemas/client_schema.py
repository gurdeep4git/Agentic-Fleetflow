from pydantic import BaseModel
from typing import Optional


class ClientBase(BaseModel):
    name: str
    contact: Optional[str] = None


class ClientCreate(ClientBase):
    pass


class ClientRead(ClientBase):
    id: int

    class Config:
        orm_mode = True


class ClientUpdate(BaseModel):
    name: Optional[str] = None
    contact: Optional[str] = None
