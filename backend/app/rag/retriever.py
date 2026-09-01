from langchain_core.documents import Document

from app.rag.vector_store import load_vector_store


def retrieve_documents(
    query: str,
    k: int = 4,
    score_threshold: float = 0.7,
) -> list[Document]:

    vector_store = load_vector_store()

    results = vector_store.similarity_search_with_score(
        query,
        k=k,
    )

    documents = []

    for document, score in results:

        if score <= score_threshold:
            documents.append(document)

    return documents