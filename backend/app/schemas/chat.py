from pydantic import BaseModel


class ChatRequest(BaseModel):

    message: str

    business_id: int


class ChatResponse(BaseModel):

    reply: str