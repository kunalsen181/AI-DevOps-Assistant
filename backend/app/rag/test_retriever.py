from app.rag.retriever import retrieve_documents


query = "How do Docker containers work?"

documents = retrieve_documents(
    query=query,
    k=4,
)

print(
    f"\nRetrieved {len(documents)} documents\n"
)

for index, document in enumerate(
    documents,
    start=1,
):

    print(
        f"--- Result {index} ---"
    )

    print(
        "Source:",
        document.metadata.get("source"),
    )

    print(
        document.page_content
    )

    print()