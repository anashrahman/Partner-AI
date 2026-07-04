from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.database import get_db
from app.models.business import Business
from app.models.user import User
from app.schemas.finance import (
    FinanceCreate,
    FinanceResponse,
)
from app.services.finance_service import FinanceService

router = APIRouter()


@router.post("/{business_id}")
def create_finance(
    business_id: int,
    data: FinanceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    business = (
        db.query(Business)
        .filter(
            Business.id == business_id,
            Business.owner_id == current_user.id,
        )
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found.",
        )

    finance = FinanceService.create_finance(
        db=db,
        business_id=business_id,
        month=data.month,
        year=data.year,
        revenue=data.revenue,
        expense=data.expense,
    )

    return {
        "success": True,
        "message": "Finance record created successfully.",
        "profit": finance.profit,
        "data": finance,
    }


@router.get("/{business_id}")
def finance_history(
    business_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    business = (
        db.query(Business)
        .filter(
            Business.id == business_id,
            Business.owner_id == current_user.id,
        )
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found.",
        )

    return FinanceService.get_finance_history(
        db,
        business_id,
    )
    
    # ==========================================
# Update Finance
# ==========================================

@router.put("/{finance_id}")
def update_finance(
    finance_id: int,
    data: FinanceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    finance = FinanceService.get_finance(
        db,
        finance_id,
    )

    if not finance:
        raise HTTPException(
            status_code=404,
            detail="Finance record not found.",
        )

    business = (
        db.query(Business)
        .filter(
            Business.id == finance.business_id,
            Business.owner_id == current_user.id,
        )
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=403,
            detail="Access denied.",
        )

    updated_finance = FinanceService.update_finance(
        db=db,
        finance_id=finance_id,
        month=data.month,
        year=data.year,
        revenue=data.revenue,
        expense=data.expense,
    )

    return {
        "success": True,
        "message": "Finance updated successfully.",
        "data": updated_finance,
    }
    
    # ==========================================
# Delete Finance
# ==========================================

@router.delete("/{finance_id}")
def delete_finance(
    finance_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    finance = FinanceService.get_finance(
        db,
        finance_id,
    )

    if not finance:
        raise HTTPException(
            status_code=404,
            detail="Finance record not found.",
        )

    business = (
        db.query(Business)
        .filter(
            Business.id == finance.business_id,
            Business.owner_id == current_user.id,
        )
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=403,
            detail="Access denied.",
        )

    FinanceService.delete_finance(
        db,
        finance_id,
    )

    return {
        "success": True,
        "message": "Finance deleted successfully.",
    }