# from fastapi import APIRouter, HTTPException
# from typing import List
# from ..schemas.trip_schema import TripCreate, TripRead
# from ..services.trip_service import get_trips, create_trip, get_trip

# router = APIRouter(prefix="/trips", tags=["trips"])


# @router.get("/", response_model=List[TripRead])
# def list_trips():
#     return get_trips()


# @router.post("/", response_model=TripRead)
# def post_trip(payload: TripCreate):
#     return create_trip(payload)


# @router.get("/{trip_id}", response_model=TripRead)
# def read_trip(trip_id: int):
#     t = get_trip(trip_id)
#     if not t:
#         raise HTTPException(status_code=404, detail="Trip not found")
#     return t
