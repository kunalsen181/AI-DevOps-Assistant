from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.schemas.chat import ChatMessageResponse


class ConversationCreateResponse(BaseModel):
    id: int
    title: str
    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )


class ConversationListResponse(BaseModel):
    id: int
    title: str
    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )


class ConversationResponse(BaseModel):
    id: int
    title: str
    created_at: datetime
    messages: list[ChatMessageResponse]

    model_config = ConfigDict(
        from_attributes=True,
    )
    
class ConversationUpdate(BaseModel):
    title: str