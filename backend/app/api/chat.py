from fastapi import APIRouter

from app.schemas.chat import ChatRequest
from app.services.ai_service import ai_service

router = APIRouter()


@router.post("/")
def chat(data: ChatRequest):

    reply = ai_service.chat(data.message)

    return {
        "reply": reply
    }