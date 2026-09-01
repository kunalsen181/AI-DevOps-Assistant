from app.rag.vector_store import create_vector_store


if __name__ == "__main__":

    vector_store = create_vector_store()

    print("Vector store created successfully.")
    print(
        "Knowledge documents indexed successfully."
    )