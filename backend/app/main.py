from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.logging import logger
from app.database.database import Base, engine

# Register Models
from app.models import User, Business

# Routers
from app.api.auth import router as auth_router
from app.api.business import router as business_router
from app.api.finance import router as finance_router
from app.api.ai import router as ai_router
from app.api.chat import router as chat_router
from app.api.dashboard import router as dashboard_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting Partner AI Backend...")

    # Development only
    # Later Sprint-4 me Alembic use karenge aur ye line remove ho jayegi.
    Base.metadata.create_all(bind=engine)

    logger.info("Database initialized successfully.")
    logger.info("Partner AI Backend Started Successfully")

    yield

    logger.info("Partner AI Backend Stopped.")


app = FastAPI(
    title="Partner AI API",
    description="Enterprise AI Business Operating System",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["System"])
def home():
    return {
        "application": "Partner AI",
        "version": "1.0.0",
        "status": "Running",
        "message": "Welcome to Partner AI Backend 🚀",
    }


@app.get("/health", tags=["System"])
def health():
    return {
        "status": "healthy",
        "database": "connected",
        "service": "Partner AI Backend",
    }


app.include_router(
    auth_router,
    prefix="/api/auth",
    tags=["Authentication"],
)

app.include_router(
    business_router,
    prefix="/api/business",
    tags=["Business"],
)

app.include_router(
    finance_router,
    prefix="/api/finance",
    tags=["Finance"],
)

app.include_router(
    ai_router,
    prefix="/api/ai",
    tags=["AI"],
)

app.include_router(
    chat_router,
    prefix="/api/chat",
    tags=["Chat"],
)
app.include_router(
    dashboard_router,
    prefix="/api/dashboard",
    tags=["Dashboard"],
)