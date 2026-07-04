from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.auth import UserRegister
from app.core.security import hash_password


class AuthService:

    def register_user(
        self,
        db: Session,
        user: UserRegister,
    ):

        existing = (
            db.query(User)
            .filter(User.email == user.email)
            .first()
        )

        if existing:
            raise ValueError("Email already registered")

        new_user = User(
            full_name=user.full_name,
            email=user.email,
            password_hash=hash_password(user.password),
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user


auth_service = AuthService()