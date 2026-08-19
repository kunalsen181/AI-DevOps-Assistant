import json

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from fastapi.responses import StreamingResponse

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.repositories.chat_repository import (
    get_recent_messages,
    save_message,
)

from app.repositories.conversation_repository import (
    create_conversation,
    get_conversation_by_id,
    update_conversation_title,
)

from app.schemas.chat import ChatRequest

from langchain_core.messages import (
    HumanMessage,
    AIMessage,
)

from app.ai.graph import chat_graph
from app.ai.memory import update_conversation_summary


router = APIRouter(
    prefix="/chat",
    tags=["Chat"],
)


@router.post("/")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    if request.conversation_id is None:

        conversation = create_conversation(
            db=db,
            user_id=current_user.id,
            title="New Chat",
        )

    else:

        conversation = get_conversation_by_id(
            db=db,
            conversation_id=request.conversation_id,
        )

        if conversation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found",
            )

        if conversation.user_id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You are not allowed to access this conversation",
            )

    if conversation.title == "New Chat":

        update_conversation_title(
            db=db,
            conversation=conversation,
            title=request.message[:50],
        )

    db.refresh(conversation)

    update_conversation_summary(
        db=db,
        conversation=conversation,
        keep_recent=20,
    )


    db.refresh(conversation)

    messages = get_recent_messages(
        db=db,
        conversation_id=conversation.id,
        limit=20,
    )

    history = []

    if conversation.summary:

        history.append(
            HumanMessage(
                content=(
                    "Here is the summary of the earlier "
                    "conversation. Use it as memory when "
                    "answering the user:\n\n"
                    f"{conversation.summary}"
                )
            )
        )

    for message in messages:

        if message.role == "user":

            history.append(
                HumanMessage(
                    content=message.content
                )
            )

        elif message.role == "assistant":

            history.append(
                AIMessage(
                    content=message.content
                )
            )

    history.append(
        HumanMessage(
            content=request.message
        )
    )

    def generate_response():

        full_response = ""

        try:


            yield (
                "data: "
                + json.dumps(
                    {
                        "conversation_id": conversation.id
                    }
                )
                + "\n\n"
            )

            for message_chunk, metadata in chat_graph.stream(
                {
                    "messages": history,
                    "conversation_summary": conversation.summary or "",
                },
                stream_mode="messages",
            ):

                content = message_chunk.content

                if isinstance(content, str):

                    if not content:
                        continue

                    full_response += content

                    yield (
                        "data: "
                        + json.dumps(content)
                        + "\n\n"
                    )

                elif isinstance(content, list):

                    for item in content:

                        if isinstance(item, str):

                            if not item:
                                continue

                            full_response += item

                            yield (
                                "data: "
                                + json.dumps(item)
                                + "\n\n"
                            )

                        elif (
                            isinstance(item, dict)
                            and "text" in item
                        ):

                            text = item["text"]

                            if not text:
                                continue

                            full_response += text

                            yield (
                                "data: "
                                + json.dumps(text)
                                + "\n\n"
                            )

            save_message(
                db=db,
                conversation_id=conversation.id,
                role="user",
                content=request.message,
            )


            save_message(
                db=db,
                conversation_id=conversation.id,
                role="assistant",
                content=full_response,
            )


            db.refresh(conversation)


            update_conversation_summary(
                db=db,
                conversation=conversation,
                keep_recent=20,
            )


            yield "data: [DONE]\n\n"


        except Exception as e:

            print(
                "ERROR IN GENERATE_RESPONSE:",
                repr(e),
            )

            yield (
                "data: "
                + json.dumps(
                    {
                        "error": str(e)
                    }
                )
                + "\n\n"
            )

    return StreamingResponse(
        generate_response(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
