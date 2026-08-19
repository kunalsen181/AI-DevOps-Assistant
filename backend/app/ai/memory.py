from sqlalchemy.orm import Session

from langchain_core.messages import HumanMessage

from app.ai.llm import llm
from app.ai.prompts import SUMMARY_PROMPT
from app.models.conversation import Conversation
from app.repositories.chat_repository import (
    get_messages_to_summarize,
)


def update_conversation_summary(
    db: Session,
    conversation: Conversation,
    keep_recent: int = 20,
):
    messages = get_messages_to_summarize(
        db=db,
        conversation_id=conversation.id,
        keep_recent=keep_recent,
    )

    if not messages:
        return conversation.summary

    formatted_messages = []

    for message in messages:
        formatted_messages.append(
            f"{message.role}: {message.content}"
        )

    messages_text = "\n".join(
        formatted_messages
    )

    prompt = SUMMARY_PROMPT.format(
        existing_summary=conversation.summary or "",
        messages=messages_text,
    )

    response = llm.invoke(
        [
            HumanMessage(
                content=prompt
            )
        ]
    )

    summary = response.content

    if isinstance(summary, list):
        summary = "".join(
            item.get("text", "")
            for item in summary
            if isinstance(item, dict)
        )

    conversation.summary = summary

    db.commit()
    db.refresh(conversation)

    return summary

