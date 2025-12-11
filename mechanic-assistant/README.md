# Mechanic Assistant AI

A production-grade RAG-powered Technical Assistant for Mechanics.

## Quick Start (How to Run)

The easiest way to run the project is using the provided setup script.

1.  **Prerequisites**: Ensure you have [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) installed and running.
2.  **Run the Setup Script**:
    ```bash
    chmod +x setup.sh
    ./setup.sh
    ```
    This script will:
    *   Start the Backend, Frontend, Qdrant (Vector DB), and Ollama (LLM) services.
    *   Wait for the LLM service to be ready.
    *   Download the required AI models (`llama3` and `nomic-embed-text`).

3.  **Access the App**:
    *   Open your browser to: **http://localhost:8080**
    *   **Login Credentials**:
        *   Username: `mechanic`
        *   Password: `password123`

---

## Features

*   **Smart Diagnostics**: Chat with an AI assistant that uses *your* manuals to solve problems.
*   **Document Ingestion**: Upload PDF manuals via the Admin panel. The system automatically chunks and indexes them.
*   **Conversation History**: access past diagnostic sessions.
*   **Context Aware**: The assistant asks clarifying questions based on previous messages in the session.
*   **Secure**: JWT-based authentication.

## Tech Stack

*   **Frontend**: React, TypeScript, TailwindCSS, Vite (Served via Nginx)
*   **Backend**: Python FastAPI, LangChain, SQLite (History)
*   **Vector DB**: Qdrant
*   **AI Engine**: Ollama (Local Llama 3)
*   **DevOps**: Docker Compose

## Manual Setup (If setup.sh fails)

1.  Start services: `docker-compose up -d`
2.  Install models manually (if needed):
    ```bash
    docker-compose exec ollama ollama pull nomic-embed-text
    docker-compose exec ollama ollama pull llama3
    ```

## Development

*   **Backend Code**: located in `backend/`.
*   **Frontend Code**: located in `frontend/`.
*   **Data**: Data persists in the `backend/mechanic.db` file and docker volumes `qdrant_data`/`ollama_data`.
