from pydantic import BaseModel


class FinanceCreate(BaseModel):
    month: str
    year: int
    revenue: float
    expense: float


class FinanceResponse(BaseModel):
    id: int
    business_id: int
    month: str
    year: int
    revenue: float
    expense: float
    profit: float

    class Config:
        from_attributes = True