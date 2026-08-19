from typing import List
from ..models.client_model import Client
from ..schemas.client_schema import ClientCreate
from ..core.database import SessionLocal

def _get_db():
    return SessionLocal()


def get_clients() -> List[Client]:
    db = _get_db()
    try:
        return db.query(Client).all()
    finally:
        db.close()


def get_client(client_id: int):
    db = _get_db()
    try:
        return db.query(Client).filter(Client.id == client_id).first()
    finally:
        db.close()


def create_client(payload: ClientCreate):
    db = _get_db()
    try:
        c = Client(**payload.dict())
        db.add(c)
        db.commit()
        db.refresh(c)
        return c
    finally:
        db.close()
