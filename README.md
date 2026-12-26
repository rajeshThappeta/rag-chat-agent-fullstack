# RAG Chat Agent: AI-Powered Full Stack Capstone

A full stack learning project that shows how to build AI features into a web application: **RAG**, **semantic search**, a **chatbot with tool calling** and a **research agent**, using Node.js, Express, MongoDB Atlas Vector Search, LangChain, local Ollama models and React.

## Project status

| Part | Status |
|---|---|
| Backend | Complete. Every route is tested with Postman |
| Frontend | User interface only. It runs on sample data and is **not yet connected** to the backend. Component actions and API integration are built in live sessions |

## Features

| Feature | What it does |
|---|---|
| Authentication | Register, login and logout with a JWT stored in an httpOnly cookie |
| Article ingestion | Accepts text, PDF or TXT, then splits it into overlapping chunks |
| Embeddings and semantic search | Stores a vector for each chunk and finds chunks by meaning |
| RAG | Answers questions using the retrieved chunks as context |
| Chatbot | Multi-turn conversations, with follow-up questions rewritten using chat history |
| Tool calling | The chatbot can search academic papers, look up a topic or translate text |
| Research agent | Picks its own tools to combine papers, clinical trials and drug safety information |

> The research agent is for learning purposes only. Its output is not medical advice.

## How RAG works here

```mermaid
flowchart LR
    subgraph Ingestion
        A[Text / PDF / TXT] --> B[Split into chunks] --> C[Create embeddings] --> D[(MongoDB Atlas)]
    end
    subgraph Answering
        E[Question] --> F[Question embedding] --> G[Vector search] --> H[LLM with context] --> I[Answer]
    end
    D --> G
```

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, React Hook Form, Zustand, Tailwind CSS |
| Backend | Node.js, Express, JWT, bcrypt, Multer |
| AI | LangChain, Ollama (`qwen3:4b` for chat, `qwen3-embedding:4b` for embeddings) |
| Database | MongoDB Atlas with Vector Search, Mongoose |
| External APIs | Crossref, Wikipedia, Sarvam AI, Europe PMC, ClinicalTrials.gov, openFDA |

## Project structure

```
rag-chat-agent-fullstack/
├── backend/
│   ├── api/            # Route handlers: auth, articles, agent
│   ├── middlewares/    # Authentication and file upload
│   ├── models/         # Mongoose models
│   ├── services/       # Chunking, embeddings, LLM and agent logic
│   ├── tools/          # Chatbot tools and agent tools
│   └── server.js
└── frontend/
    └── src/
        ├── components/ # All UI components
        ├── stores/     # Zustand stores
        ├── App.jsx     # Router configuration
        └── sampleData.js
```

## Prerequisites

- [Node.js](https://nodejs.org) 22.22 or later
- [Ollama](https://ollama.com)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (the free tier works)
- A [Sarvam AI](https://www.sarvam.ai) API key, needed only for the translation tool

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/rajeshThappeta/rag-chat-agent-fullstack.git
cd rag-chat-agent-fullstack
```

### 2. Download the AI models

```bash
ollama pull qwen3:4b
ollama pull qwen3-embedding:4b
```

### 3. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

| Variable | Description |
|---|---|
| `DB_URL` | MongoDB Atlas connection string |
| `PORT` | Server port, for example `5001` |
| `SARVAM_API_KEY` | Sarvam AI key for translation |
| `JWT_SECRET` | Any long random string |

Never commit your `.env` file.

### 4. Create the vector search index

In MongoDB Atlas, create a **Vector Search** index named `article_vector_index` on the `chunks` collection:

```json
{
  "fields": [
    { "type": "vector", "path": "embedding", "numDimensions": 2560, "similarity": "cosine" },
    { "type": "filter", "path": "articleId" }
  ]
}
```

### 5. Start the backend

```bash
npm start
```

You should see `Connected to DB`.

### 6. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The frontend runs without the backend for now: any email and password will sign you in.

## API reference

| Method | Endpoint | Purpose | Login required |
|---|---|---|:---:|
| POST | `/api/auth/register` | Create an account | No |
| POST | `/api/auth/login` | Log in | No |
| POST | `/api/auth/logout` | Log out | No |
| GET | `/api/auth/me` | Get the current user | Yes |
| POST | `/api/articles` | Ingest text | Yes |
| POST | `/api/articles/upload` | Ingest a PDF or TXT file (max 5 MB) | Yes |
| POST | `/api/articles/:articleId/search` | Semantic search with a RAG answer | Yes |
| POST | `/api/articles/chat` | Chat about an article | Yes |
| POST | `/api/agent/research` | Run the research agent | Yes |

The [backend README](backend/README.md) explains the RAG, chat and tool calling flows step by step. The route handlers are in [`backend/api`](backend/api).

## For students

Build the frontend yourself first: create the React app, set up routing and design the components. Use this repository as a reference rather than copying the code.

**Coming up in the live sessions**

- Component actions and API calls
- Enabling CORS on the backend
- Protected routes

## Troubleshooting

| Problem | Fix |
|---|---|
| Protected endpoints return `401` | Log in first, and check that `JWT_SECRET` is set |
| `ECONNREFUSED 11434` | Start Ollama with `ollama serve` |
| `model not found` | Run the `ollama pull` commands from step 2 |
| Search returns no chunks | Wait a few seconds after ingesting, and check that the Atlas index is ready |
| `Error in DB connection` | Check `DB_URL` and your IP address in Atlas Network Access |

## Author

**Rajesh T**, MastersCoding AI Labs ([@rajeshThappeta](https://github.com/rajeshThappeta))
