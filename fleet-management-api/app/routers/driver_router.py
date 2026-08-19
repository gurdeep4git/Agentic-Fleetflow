# from fastapi import APIRouter, HTTPException
# from typing import List
# from ..schemas.driver_schema import DriverCreate, DriverRead
# from ..services.driver_service import get_drivers, create_driver, get_driver

# router = APIRouter(prefix="/drivers", tags=["drivers"])


# @router.get("/", response_model=List[DriverRead])
# def list_drivers():
#     return get_drivers()


# @router.post("/", response_model=DriverRead)
# def post_driver(payload: DriverCreate):
#     return create_driver(payload)


# @router.get("/{driver_id}", response_model=DriverRead)
# def read_driver(driver_id: int):
#     d = get_driver(driver_id)
#     if not d:
#         raise HTTPException(status_code=404, detail="Driver not found")
#     return d
