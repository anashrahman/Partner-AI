from fastapi import APIRouter, HTTPException
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.business import Business
from app.models.finance import Finance
from app.schemas.chat import ChatRequest
from app.services.ai_service import ai_service

router = APIRouter()


@router.post("/")
def chat(data: ChatRequest):

    db: Session = SessionLocal()

    try:

        business = (
            db.query(Business)
            .filter(Business.id == data.business_id)
            .first()
        )

        if not business:
            raise HTTPException(
                status_code=404,
                detail="Business not found."
            )

        latest_finance = (
            db.query(Finance)
            .filter(Finance.business_id == data.business_id)
            .order_by(
                Finance.year.desc(),
                Finance.id.desc(),
            )
            .first()
        )

        reply = ai_service.chat(
            message=data.message,
            business={
                "business_name": business.business_name,
                "industry": business.industry,
                "country": business.country,
                "currency": business.currency,
                "revenue": latest_finance.revenue if latest_finance else 0,
                "expense": latest_finance.expense if latest_finance else 0,
                "profit": latest_finance.profit if latest_finance else 0,
            },
        )

        return {
            "reply": reply
        }

    finally:

        db.close()