from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.business import Business
from app.models.finance import Finance
from app.models.user import User


class DashboardService:

    @staticmethod
    def get_overview(
        db: Session,
        current_user: User,
    ):
        total_businesses = (
            db.query(Business)
            .filter(Business.owner_id == current_user.id)
            .count()
        )

        finance_query = (
            db.query(Finance)
            .join(Business)
            .filter(Business.owner_id == current_user.id)
        )

        total_revenue = (
            finance_query.with_entities(
                func.coalesce(func.sum(Finance.revenue), 0)
            ).scalar()
            or 0
        )

        total_expense = (
            finance_query.with_entities(
                func.coalesce(func.sum(Finance.expense), 0)
            ).scalar()
            or 0
        )

        total_profit = (
            finance_query.with_entities(
                func.coalesce(func.sum(Finance.profit), 0)
            ).scalar()
            or 0
        )

        profit_margin = (
            round((total_profit / total_revenue) * 100, 2)
            if total_revenue > 0
            else 0
        )

        ai_score = 50

        if profit_margin >= 30:
            ai_score += 20

        if total_profit > 0:
            ai_score += 20

        if total_businesses > 0:
            ai_score += 10

        ai_score = min(ai_score, 100)

        if ai_score >= 80:
            risk_level = "Low"
        elif ai_score >= 60:
            risk_level = "Medium"
        else:
            risk_level = "High"

        return {
            "total_businesses": total_businesses,
            "total_revenue": total_revenue,
            "total_expense": total_expense,
            "net_profit": total_profit,
            "profit_margin": profit_margin,
            "ai_score": ai_score,
            "risk_level": risk_level,
        }

    @staticmethod
    def get_revenue_trend(
        db: Session,
        current_user: User,
    ):
        records = (
            db.query(Finance)
            .join(Business)
            .filter(Business.owner_id == current_user.id)
            .order_by(Finance.year, Finance.month)
            .all()
        )

        return [
            {
                "month": f"{item.month} {item.year}",
                "revenue": item.revenue,
            }
            for item in records
        ]

    @staticmethod
    def get_expense_trend(
        db: Session,
        current_user: User,
    ):
        records = (
            db.query(Finance)
            .join(Business)
            .filter(Business.owner_id == current_user.id)
            .order_by(Finance.year, Finance.month)
            .all()
        )

        return [
            {
                "month": f"{item.month} {item.year}",
                "expense": item.expense,
            }
            for item in records
        ]

    @staticmethod
    def get_profit_trend(
        db: Session,
        current_user: User,
    ):
        records = (
            db.query(Finance)
            .join(Business)
            .filter(Business.owner_id == current_user.id)
            .order_by(Finance.year, Finance.month)
            .all()
        )

        return [
            {
                "month": f"{item.month} {item.year}",
                "profit": item.profit,
            }
            for item in records
        ]

    @staticmethod
    def get_business_performance(
        db: Session,
        current_user: User,
    ):
        businesses = (
            db.query(
                Business.business_name,
                func.coalesce(func.sum(Finance.profit), 0).label("profit"),
            )
            .outerjoin(Finance, Business.id == Finance.business_id)
            .filter(Business.owner_id == current_user.id)
            .group_by(Business.id, Business.business_name)
            .order_by(func.sum(Finance.profit).desc())
            .all()
        )

        return [
            {
                "business": item.business_name,
                "profit": float(item.profit),
            }
            for item in businesses
        ]

    @staticmethod
    def get_insights(
        db: Session,
        current_user: User,
    ):
        overview = DashboardService.get_overview(
            db,
            current_user,
        )

        insights = []

        if overview["total_revenue"] > overview["total_expense"]:
            insights.append("Revenue is higher than expenses.")

        if overview["net_profit"] > 0:
            insights.append("Business is generating profit.")
        else:
            insights.append("Business is operating at a loss.")

        if overview["profit_margin"] >= 30:
            insights.append("Profit margin is excellent.")
        elif overview["profit_margin"] >= 15:
            insights.append("Profit margin is healthy.")
        else:
            insights.append("Profit margin needs improvement.")

        if overview["risk_level"] == "Low":
            insights.append("Financial risk is low.")
        elif overview["risk_level"] == "Medium":
            insights.append("Financial risk is moderate.")
        else:
            insights.append("Financial risk is high.")

        return {
            "insights": insights
        }