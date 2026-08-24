from fastapi import APIRouter
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.ai.ai_service import chat_with_ai


router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


@router.post("", response_model=ChatResponse) 
def chat(request: ChatRequest):

    answer = chat_with_ai(request.message)

    return answer