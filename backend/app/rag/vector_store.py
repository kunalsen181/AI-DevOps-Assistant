from pathlib import Path

from langchain_community.vectorstores import FAISS

from app.rag.embeddings import get_embeddings
from app.rag.splitter import split_documents


BASE_DIR = Path(__file__).resolve().parents[2]

VECTOR_STORE_DIR = BASE_DIR / "vector_store"


def create_vector_store():

    documents = split_documents()

    if not documents:
        raise ValueError(
            "No knowledge documents found."
        )

    embeddings = get_embeddings()

    vector_store = FAISS.from_documents(
        documents,
        embeddings,
    )

    vector_store.save_local(
        str(VECTOR_STORE_DIR)
    )

    return vector_store


def load_vector_store():

    embeddings = get_embeddings()

    if not VECTOR_STORE_DIR.exists():
        return create_vector_store()

    return FAISS.load_local(
        str(VECTOR_STORE_DIR),
        embeddings,
        allow_dangerous_deserialization=True,
    )