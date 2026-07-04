from pydantic import BaseModel, Field


# ==========================
# Create Business
# ==========================

class BusinessCreate(BaseModel):
    business_name: str = Field(..., min_length=2, max_length=255)
    industry: str = Field(..., min_length=2, max_length=255)
    country: str = Field(..., min_length=2, max_length=100)
    currency: str = Field(..., min_length=2, max_length=20)


# ==========================
# Update Business
# ==========================

class BusinessUpdate(BaseModel):
    business_name: str | None = None
    industry: str | None = None
    country: str | None = None
    currency: str | None = None


# ==========================
# Response
# ==========================

class BusinessResponse(BaseModel):
    id: int
    business_name: str
    industry: str
    country: str
    currency: str
    owner_id: int

    class Config:
        from_attributes = True