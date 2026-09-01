from langgraph.graph import (
    StateGraph,
    MessagesState,
    START,
)

from app.ai.llm import llm
from app.ai.prompt import chat_prompt
from app.rag.retriever import retrieve_documents


class ChatState(MessagesState):
    conversation_summary: str


def call_llm(state: ChatState):

    messages = state["messages"]

    current_question = messages[-1].content

    documents = retrieve_documents(
        query=current_question,
        k=4,
    )

    context_parts = []

    for document in documents:

        source = document.metadata.get(
            "source",
            "unknown",
        )

        context_parts.append(
            f"Source: {source}\n"
            f"{document.page_content}"
        )

    context = "\n\n".join(
        context_parts
    )

    if not context:
        context = (
            "No relevant information was found "
            "in the DevOps knowledge base."
        )

    prompt_messages = chat_prompt.invoke(
        {
            "messages": messages,
            "conversation_summary":
                state.get(
                    "conversation_summary",
                    "",
                ),
            "context": context,
        }
    )

    response = llm.invoke(
        prompt_messages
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