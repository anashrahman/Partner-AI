from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.business import Business
from app.models.finance import Finance
from app.services.ai_service import ai_service

router = APIRouter()


@router.get("/analyze/{business_id}")
def analyze_business(
    business_id: int,
    db: Session = Depends(get_db),
):

    # ==========================
    # Find Business
    # ==========================

    business = (
        db.query(Business)
        .filter(Business.id == business_id)
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found.",
        )

    # ==========================
    # Latest Finance Record
    # ==========================

    latest_finance = (
        db.query(Finance)
        .filter(Finance.business_id == business_id)
        .order_by(
            Finance.year.desc(),
            Finance.id.desc(),
        )
        .first()
    )

    # ==========================
    # Finance History
    # ==========================

    finance_history = (
        db.query(Finance)
        .filter(Finance.business_id == business_id)
        .order_by(
            Finance.year.asc(),
            Finance.id.asc(),
        )
        .all()
    )

    history = []

    for item in finance_history:

        history.append(
            {
                "month": item.month,
                "year": item.year,
                "revenue": item.revenue,
                "expense": item.expense,
                "profit": item.profit,
            }
        )

    # ==========================
    # AI Analysis
    # ==========================

    result = ai_service.analyze_business(
        {
            "business_name": business.business_name,
            "industry": business.industry,
            "country": business.country,
            "currency": business.currency,
            "revenue": latest_finance.revenue if latest_finance else 0,
            "expense": latest_finance.expense if latest_finance else 0,
            "profit": latest_finance.profit if latest_finance else 0,
            "month": latest_finance.month if latest_finance else "",
            "year": latest_finance.year if latest_finance else 0,
            "history": history,
        }
    )

    return result