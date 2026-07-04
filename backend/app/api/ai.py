from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.business import Business
from app.services.ai_service import ai_service

router = APIRouter()


@router.get("/analyze/{business_id}")
def analyze_business(
    business_id: int,
    db: Session = Depends(get_db)
):

    business = (
        db.query(Business)
        .filter(Business.id == business_id)
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found."
        )

    result = ai_service.analyze_business(
        {
            "business_name": business.business_name,
            "business_type": business.business_type,
            "city": business.city,
            "budget": business.budget,
        }
    )

    return result