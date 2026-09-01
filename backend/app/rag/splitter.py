from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.rag.loader import load_documents


def split_documents(
    chunk_size: int = 800,
    chunk_overlap: int = 150,
):
    documents = load_documents()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
    )

    return splitter.split_documents(documents)