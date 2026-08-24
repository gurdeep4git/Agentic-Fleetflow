from typing import Literal

from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    type: Literal["text", "table"]
    content: str | None = None
    title: str | None = None
    columns: list[str] | None = None
    rows: list[dict] | None = None