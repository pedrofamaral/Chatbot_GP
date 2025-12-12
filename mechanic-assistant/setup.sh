#!/bin/bash

# Function to check if a command exists
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

# Check for Docker and Docker Compose
if ! command_exists docker; then
  echo "Error: Docker is not installed."
  exit 1
fi

echo "Starting services..."
docker-compose up -d

echo "Waiting for Ollama to be ready..."
until curl -s http://localhost:11434/api/tags > /dev/null; do
  sleep 5
  echo "Waiting for Ollama..."
done

echo "Pulling Embedding Model (nomic-embed-text)..."
docker-compose exec ollama ollama pull nomic-embed-text

echo "Pulling LLM (llama3)..."
docker-compose exec ollama ollama pull llama3

echo "Setup Complete! Access the application at http://localhost:8080"
