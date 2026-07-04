from sqlalchemy.orm import Session

from app.models.business import Business
from app.models.finance import Finance


class FinanceService:

    @staticmethod
    def calculate_profit(revenue: float, expense: float):
        return revenue - expense

    @staticmethod
    def create_finance(
        db: Session,
        business_id: int,
        month: str,
        year: int,
        revenue: float,
        expense: float,
    ):
        business = (
            db.query(Business)
            .filter(Business.id == business_id)
            .first()
        )

        if not business:
            return None

        finance = Finance(
            business_id=business_id,
            month=month,
            year=year,
            revenue=revenue,
            expense=expense,
            profit=FinanceService.calculate_profit(
                revenue,
                expense,
            ),
        )

        db.add(finance)
        db.commit()
        db.refresh(finance)

        return finance

    @staticmethod
    def get_finance(
        db: Session,
        finance_id: int,
    ):
        return (
            db.query(Finance)
            .filter(Finance.id == finance_id)
            .first()
        )

    @staticmethod
    def get_finance_history(
        db: Session,
        business_id: int,
    ):
        return (
            db.query(Finance)
            .filter(Finance.business_id == business_id)
            .order_by(
                Finance.year.desc(),
                Finance.month.desc(),
            )
            .all()
        )

    @staticmethod
    def update_finance(
        db: Session,
        finance_id: int,
        month: str,
        year: int,
        revenue: float,
        expense: float,
    ):
        finance = (
            db.query(Finance)
            .filter(Finance.id == finance_id)
            .first()
        )

        if not finance:
            return None

        finance.month = month
        finance.year = year
        finance.revenue = revenue
        finance.expense = expense
        finance.profit = FinanceService.calculate_profit(
            revenue,
            expense,
        )

        db.commit()
        db.refresh(finance)

        return finance

    @staticmethod
    def delete_finance(
        db: Session,
        finance_id: int,
    ):
        finance = (
            db.query(Finance)
            .filter(Finance.id == finance_id)
            .first()
        )

        if not finance:
            return False

        db.delete(finance)
        db.commit()

        return True

    @staticmethod
    def get_total_profit(
        db: Session,
        business_id: int,
    ):
        finances = (
            db.query(Finance)
            .filter(Finance.business_id == business_id)
            .all()
        )

        return sum(finance.profit for finance in finances)

    @staticmethod
    def get_total_revenue(
        db: Session,
        business_id: int,
    ):
        finances = (
            db.query(Finance)
            .filter(Finance.business_id == business_id)
            .all()
        )

        return sum(finance.revenue for finance in finances)

    @staticmethod
    def get_total_expense(
        db: Session,
        business_id: int,
    ):
        finances = (
            db.query(Finance)
            .filter(Finance.business_id == business_id)
            .all()
        )

        return sum(finance.expense for finance in finances)