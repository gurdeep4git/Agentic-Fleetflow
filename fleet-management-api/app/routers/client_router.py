# from fastapi import APIRouter, HTTPException
# from typing import List
# from ..schemas.client_schema import ClientCreate, ClientRead
# from ..services.client_service import get_clients, create_client, get_client

# router = APIRouter(prefix="/clients", tags=["clients"])


# @router.get("/", response_model=List[ClientRead])
# def list_clients():
#     return get_clients()


# @router.post("/", response_model=ClientRead)
# def post_client(payload: ClientCreate):
#     return create_client(payload)


# @router.get("/{client_id}", response_model=ClientRead)
# def read_client(client_id: int):
#     c = get_client(client_id)
#     if not c:
#         raise HTTPException(status_code=404, detail="Client not found")
#     return c
