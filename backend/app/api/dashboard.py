from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.services.dashboard_service import DashboardService

router = APIRouter()


@router.get("/overview")
def dashboard_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "Dashboard loaded successfully.",
        "data": DashboardService.get_overview(
            db=db,
            current_user=current_user,
        ),
    }


@router.get("/revenue-trend")
def revenue_trend(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "Revenue trend loaded successfully.",
        "data": DashboardService.get_revenue_trend(
            db=db,
            current_user=current_user,
        ),
    }


@router.get("/expense-trend")
def expense_trend(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "Expense trend loaded successfully.",
        "data": DashboardService.get_expense_trend(
            db=db,
            current_user=current_user,
        ),
    }


@router.get("/profit-trend")
def profit_trend(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "Profit trend loaded successfully.",
        "data": DashboardService.get_profit_trend(
            db=db,
            current_user=current_user,
        ),
    }


@router.get("/business-performance")
def business_performance(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "Business performance loaded successfully.",
        "data": DashboardService.get_business_performance(
            db=db,
            current_user=current_user,
        ),
    }


@router.get("/insights")
def insights(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "success": True,
        "message": "AI insights loaded successfully.",
        "data": DashboardService.get_insights(
            db=db,
            current_user=current_user,
        ),
    }