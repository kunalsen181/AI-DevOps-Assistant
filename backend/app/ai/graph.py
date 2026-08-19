from typing import TypedDict

from langgraph.graph import (
    StateGraph,
    START,
)

from langchain_core.messages import AnyMessage

from app.ai.llm import llm
from app.ai.prompt import chat_prompt


class ChatState(TypedDict):
    messages: list[AnyMessage]
    conversation_summary: str


def call_llm(state: ChatState):

    messages = chat_prompt.invoke(
        {
            "messages": state["messages"],
            "conversation_summary": state[
                "conversation_summary"
            ],
        }
    )

    response = llm.invoke(
        messages
    )

    return {
        "messages": [response]
    }


graph = StateGraph(ChatState)

graph.add_node(
    "llm",
    call_llm,
)

graph.add_edge(
    START,
    "llm",
)

chat_graph = graph.compile()
