# CareerForge AI

A full-stack AI-powered Career Intelligence Platform that helps students and job seekers analyze resumes, improve placement readiness, and prepare for technical interviews through personalized AI-driven guidance.

## Architecture

This project is built using a modern microservices architecture:

1. **Frontend (`/frontend`)**: React + Tailwind CSS + Framer Motion. Handles the user interface, dashboards, and real-time mock interview interactions.
2. **Backend (`/backend`)**: Spring Boot 3 + Spring Security (JWT) + PostgreSQL. Manages users, roles, core business logic, and data persistence.
3. **AI Service (`/ai-service`)**: Python + FastAPI. Handles resume parsing, AI mentoring, interview question generation, and ATS scoring.

## Prerequisites

- Node.js 18+
- Java 21+
- Maven 3.9+
- Python 3.10+
- Docker and Docker Compose

## Quick Start

1. **Start the Infrastructure** (PostgreSQL):
   ```bash
   docker-compose up -d
   ```

2. **Start the AI Microservice**:
   ```bash
   cd ai-service
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

3. **Start the Spring Boot Backend**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

4. **Start the React Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
