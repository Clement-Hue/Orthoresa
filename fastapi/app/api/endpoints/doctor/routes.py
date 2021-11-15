from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api import deps
from .schemas import DoctorModel
from app.modules import Doctor

router = APIRouter()

@router.get('/', response_model=List[DoctorModel])
def get_active_doctors(db: Session = Depends(deps.get_db)):
    return db.query(Doctor).filter(Doctor.is_active == True).all()