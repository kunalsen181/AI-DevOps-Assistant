from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)
from app.dependencies.auth import get_current_user
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.user import User

router = APIRouter()

@router.get("/profile")
def profile(
    current_user: User = Depends(get_current_user),
):
    return current_user