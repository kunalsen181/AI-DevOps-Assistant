from app.rag.embeddings import get_embeddings


embeddings = get_embeddings()

text = "Docker containers provide isolated application environments."

vector = embeddings.embed_query(text)

print("Vector dimensions:", len(vector))
print("First 10 values:", vector[:10])