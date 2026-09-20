<div align="center">

# 🤖 AI DevOps Assistant

### An AI-powered DevOps companion for learning, troubleshooting, and solving real-world infrastructure problems.

Built with **React, FastAPI, PostgreSQL, LangChain, LangGraph, RAG, and Google Gemini.**

<br/>

![React](https://img.shields.io/badge/React-2026?style=for-the-badge&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-2026?style=for-the-badge&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-2026?style=for-the-badge&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-2026?style=for-the-badge&logo=postgresql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google%20Gemini-AI-4285F4?style=for-the-badge&logo=google)

</div>

---

## 📌 Overview

**AI DevOps Assistant** is a full-stack AI application designed for DevOps learning, troubleshooting, and infrastructure assistance.

The application combines modern AI and web technologies to provide contextual DevOps guidance with persistent conversations and real-time responses.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI DevOps Assistant** | Contextual assistance for DevOps and infrastructure problems |
| 📚 **RAG** | Retrieves relevant information from the DevOps knowledge base |
| 🧠 **Conversation Memory** | Maintains context across conversations |
| 📝 **Summarization** | Preserves important context from older messages |
| ⚡ **Streaming Responses** | Real-time AI responses using Server-Sent Events |
| 🔐 **JWT Authentication** | Secure user authentication |
| 💬 **Conversation Management** | Create, rename, select and delete conversations |
| 🗄️ **PostgreSQL** | Persistent storage for users and conversations |
| 💻 **Markdown & Code** | Formatted responses with syntax-highlighted code |
| 📊 **Table Rendering** | Proper Markdown table support |
| 📱 **Responsive UI** | Desktop and mobile-friendly interface |

---

## 🛠️ DevOps Topics

The assistant focuses on practical DevOps concepts including:

```text
Linux
Docker
Kubernetes
Terraform
Ansible
AWS
CI/CD
Git & GitHub
Infrastructure as Code
Cloud Infrastructure
Networking
Monitoring & Observability
```

---

## 🧰 Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| ⚛️ React | Frontend application |
| 🎨 Tailwind CSS | UI styling |
| 📝 React Markdown | Markdown rendering |
| 📊 Remark GFM | Tables and GitHub Markdown |
| 💻 React Syntax Highlighter | Code highlighting |
| 🔹 Lucide React | UI icons |

### Backend

| Technology | Purpose |
|---|---|
| 🐍 Python | Backend development |
| ⚡ FastAPI | REST API |
| 🗄️ SQLAlchemy | Database ORM |
| 🔐 JWT | Authentication |
| ✅ Pydantic | Data validation |
| 📡 SSE | Streaming responses |

### AI

| Technology | Purpose |
|---|---|
| ✨ Google Gemini | Large Language Model |
| 🔗 LangChain | LLM integration |
| 🧩 LangGraph | AI workflow orchestration |
| 📚 RAG | Knowledge retrieval |
| 🧠 Conversation Memory | Context preservation |
| 📝 Summarization | Long conversation management |

### Database

```text
PostgreSQL
```

---

## 🏗️ Application Flow

```text
User
  │
  ▼
React Frontend
  │
  │ HTTP / SSE
  ▼
FastAPI Backend
  │
  ├── Authentication
  ├── Conversation Memory
  ├── RAG Retrieval
  │
  ▼
LangGraph
  │
  ▼
Google Gemini
  │
  ▼
Streaming Response
  │
  ▼
React UI
```

---

## 📚 RAG Flow

```text
DevOps Knowledge Base
        │
        ▼
Document Loading
        │
        ▼
Document Processing
        │
        ▼
Relevant Knowledge
        │
        ▼
User Question + Context
        │
        ▼
Google Gemini
        │
        ▼
AI Response
```

---

## 🧠 Conversation Memory

The application stores conversations and messages in PostgreSQL.

```text
Conversation
     │
     ├── User Message
     ├── Assistant Response
     ├── User Message
     └── Assistant Response
```

For longer conversations, older messages can be summarized while recent messages remain available as active context.

---

## 📂 Project Structure

```text
ai-devops-assistant/
│
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   ├── dependencies/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── rag/
│   │   └── db/
│   │
│   ├── knowledge/
│   ├── requirements.txt
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

---

## 🔌 API

### Authentication

```http
POST /auth/register
POST /auth/login
```

### User

```http
GET /user/profile
```

### Conversations

```http
GET    /conversations/
GET    /conversations/{conversation_id}
PATCH  /conversations/{conversation_id}
DELETE /conversations/{conversation_id}
```

### Chat

```http
POST /chat/
```

The chat endpoint streams AI responses using **Server-Sent Events (SSE)**.

---

## ⚙️ Setup

### Backend

```bash
cd backend

python -m venv .venv
```

Activate the virtual environment on Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the `.env` file:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/ai_devops_assistant

GEMINI_API_KEY=your_gemini_api_key

SECRET_KEY=your_secret_key

ALGORITHM=HS256
```

Start the backend:

```bash
uvicorn main:app --reload
```

API:

```text
http://127.0.0.1:8000
```

Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Open the URL displayed by Vite.

---

## 💬 Example Questions

```text
What is the difference between Docker and Kubernetes?

How does a Kubernetes Service work?

Explain Terraform state.

How do I troubleshoot a Docker container that keeps restarting?

What is the difference between an Ansible inventory and playbook?

Explain AWS VPC architecture.

How does CI/CD work?
```

---

## 🧠 Engineering Concepts

```text
REST APIs
JWT Authentication
PostgreSQL
SQLAlchemy ORM
Server-Sent Events
LLM Integration
Prompt Engineering
LangChain
LangGraph
RAG
Conversation Memory
AI Summarization
React State Management
Responsive UI
Markdown Rendering
Git & GitHub
```

---

## 🔮 Future Improvements

- Controlled DevOps tool execution
- CI/CD pipeline integrations
- Cloud resource integrations
- Infrastructure diagnostics
- GitHub repository analysis
- Production deployment

---

## 👨‍💻 Author

<div align="center">

### Kunal Sen

**AI • DevOps • Cloud • Automation**

</div>
