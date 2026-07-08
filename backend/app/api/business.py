from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.business import Business
from app.models.user import User

from app.schemas.business import (
    BusinessCreate,
    BusinessUpdate,
)

from app.core.security import get_current_user

router = APIRouter()


# ==========================================
# Create Business
# ==========================================

@router.post("/create", status_code=status.HTTP_201_CREATED)
def create_business(
    data: BusinessCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    business = Business(
        business_name=data.business_name,
        industry=data.industry,
        country=data.country,
        currency=data.currency,
        owner_id=current_user.id,
    )

    db.add(business)
    db.commit()
    db.refresh(business)

    return {
        "success": True,
        "message": "Business created successfully.",
        "data": business,
    }


# ==========================================
# Get My Businesses
# ==========================================

@router.get("/my-businesses")
def get_my_businesses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    businesses = (
        db.query(Business)
        .filter(Business.owner_id == current_user.id)
        .all()
    )

    return {
        "success": True,
        "message": "Businesses fetched successfully.",
        "data": businesses,
    }


# ==========================================
# Update Business
# ==========================================

@router.put("/{business_id}")
def update_business(
    business_id: int,
    data: BusinessUpdate,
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

    if business is None:
        raise HTTPException(
            status_code=404,
            detail="Business not found.",
        )

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(business, key, value)

    db.commit()
    db.refresh(business)

    return {
        "success": True,
        "message": "Business updated successfully.",
        "data": business,
    }


# ==========================================
# Delete Business
# ==========================================

@router.delete("/{business_id}")
def delete_business(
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

    if business is None:
        raise HTTPException(
            status_code=404,
            detail="Business not found.",
        )

    db.delete(business)
    db.commit()

    return {
        "success": True,
        "message": "Business deleted successfully.",
    }
    
    