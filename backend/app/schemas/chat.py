from pydantic import BaseModel
from pydantic import ConfigDict


class ChatRequest(BaseModel):
    conversation_id: int | None = None
    message: str
    
class ChatMessageResponse(BaseModel):
    role: str
    content: str
    
    model_config = ConfigDict(
        from_attributes=True,
    )
    
class ChatResponse(BaseModel):
    conversation_id: int
    response: str