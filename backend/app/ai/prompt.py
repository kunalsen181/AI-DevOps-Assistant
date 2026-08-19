from langchain_core.prompts import (
    ChatPromptTemplate,
    MessagesPlaceholder,
)

from app.ai.prompts import SYSTEM_PROMPT


chat_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            SYSTEM_PROMPT,
        ),
        (
            "system",
            "Conversation memory:\n{conversation_summary}",
        ),
        MessagesPlaceholder(
            variable_name="messages",
        ),
    ]
)

