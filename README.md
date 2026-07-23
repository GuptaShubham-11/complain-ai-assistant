# AI-Powered Pharmaceutical Complaint Management System

An AI-powered web application for managing pharmaceutical product complaints. 

### System Design
![System Design](./public/diagram.png)

---

## Tech Stack

### Frontend
- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Vite

### Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Groq LLM

---

## Prerequisites

- Python 3.10+
- Node.js 18+
- pnpm
- PostgreSQL

---

# Backend Setup

1. Navigate to the backend folder.

```bash
cd backend
```

2. Create a virtual environment.

```bash
python -m venv venv
```

3. Activate the virtual environment.

**Windows**

```bash
venv\Scripts\activate
```

**Linux / macOS**

```bash
source venv/bin/activate
```

4. Install dependencies.

```bash
pip install -r requirements.txt
```

5. Configure the `.env` file with your database and Groq API credentials.

```bash
cp backend/env.example backend/.env
```

6. Start the backend server.

```bash
uvicorn app.main:app --reload
```

Backend will be available at:

```
http://localhost:8000
```

---

# Frontend Setup

1. Navigate to the frontend folder.

```bash
cd frontend
```

2. Install dependencies.

```bash
pnpm install
```

3. Start the development server.

```bash
pnpm run dev
```

Frontend will be available at:

```
http://localhost:5173
```

---

# Features

- Upload complaint PDF
- AI-assisted complaint extraction
- Auto-fill complaint form
- Create, View, Edit, and Delete complaints
- PostgreSQL database integration
- AI chat assistant for complaint processing

---

# API Documentation

After starting the backend, Swagger documentation is available at:

```
http://localhost:8000/docs
```
