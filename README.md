#  Tender Live

<img width="1907" height="855" alt="image" src="https://github.com/user-attachments/assets/dd92394b-383e-4eb9-ab09-ab282ab509d8" /> , <img width="1907" height="851" alt="image" src="https://github.com/user-attachments/assets/e216222e-7a87-488f-b31c-62b94842b9c7" />



<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=700&size=28&duration=3000&pause=1000&color=F5B841&center=true&vCenter=true&width=1000&lines=Agentic+Tender+Discovery+Platform;AI-Powered+Procurement+Intelligence;Multi-Agent+Tender+Analysis;Transforming+Tender+Discovery+into+Tender+Intelligence" />

<br>

![Stars](https://img.shields.io/github/stars/yourusername/tender-live?style=for-the-badge)
![Forks](https://img.shields.io/github/forks/yourusername/tender-live?style=for-the-badge)
![Issues](https://img.shields.io/github/issues/yourusername/tender-live?style=for-the-badge)
![License](https://img.shields.io/github/license/yourusername/tender-live?style=for-the-badge)

<br>

![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?style=for-the-badge\&logo=postgresql)
![Redis](https://img.shields.io/badge/Redis-Queue-DC382D?style=for-the-badge\&logo=redis)
![Celery](https://img.shields.io/badge/Celery-Workers-37814A?style=for-the-badge)
![Gemini](https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge)

</div>

---

# 🌍 Why Tender Live?

### Imagine this...

You receive a **150-page government tender document**.

Now answer these questions within 5 minutes:

✅ What is the eligibility criteria?

✅ What is the submission deadline?

✅ What documents are required?

✅ What are the technical requirements?

✅ What are the risks?

Most people would spend hours finding these answers.

Tender Live does it in seconds.

---

# 🎯 Problem Statement

Government procurement opportunities are scattered across multiple portals.

Businesses face:

🔴 Information Overload

🔴 Manual Document Analysis

🔴 Missed Deadlines

🔴 Complex Eligibility Verification

🔴 Hundreds of Pages of Documentation

🔴 Lost Opportunities

---

# 🚀 Our Solution

Tender Live combines:

* Agentic AI
* Document Intelligence
* Real-Time Tender Discovery
* LLM-Powered Analysis
* Eligibility Intelligence

to automatically transform raw procurement data into actionable business insights.

---

# 🤖 AI Workforce

Tender Live is powered by multiple intelligent agents.

```mermaid
flowchart LR

A[Discovery Agent] --> B[Document Intelligence Agent]
B --> C[Information Extraction Agent]
C --> D[Eligibility Agent]
D --> E[Summary & Insight Agent]
E --> F[Dashboard]
```

---

## 🔍 Discovery Agent

### Responsibility

* Discover tenders
* Monitor procurement portals
* Trigger workflows

### Output

```text
Tender Metadata
Tender Links
Tender Documents
```

---

## 📄 Document Intelligence Agent

### Responsibility

* Read PDFs
* Extract text
* Understand structure

### Capabilities

* Layout Analysis
* Document Understanding
* Context Detection

---

## 🏷 Information Extraction Agent

### Extracts

* Tender Title
* Budget
* Deadlines
* Department Details
* Required Documents
* Eligibility Requirements

---

## ✅ Eligibility Agent

### Evaluates

Company Profile
VS
Tender Requirements

### Generates

* Match Score
* Qualification Status
* Risk Indicators

---

## 📈 Summary Agent

### Generates

* Executive Summaries
* Key Insights
* Risk Assessment
* AI Recommendations

---

# ⚡ End-to-End Workflow

```mermaid
flowchart TD

A[Tender Portal / Manual Upload]
--> B[Discovery Agent]

B --> C[Document Intelligence]

C --> D[Information Extraction]

D --> E[Eligibility Analysis]

E --> F[Summary Generation]

F --> G[Tender Intelligence Dashboard]
```

---

# 🏗 System Architecture

```mermaid
flowchart TD

U[User]

FE[React Frontend]

API[FastAPI]

REDIS[Redis Queue]

CELERY[Celery Workers]

DB[(PostgreSQL)]

LLM[Gemini AI]

U --> FE

FE --> API

API --> REDIS

REDIS --> CELERY

CELERY --> LLM

CELERY --> DB

API --> DB
```

---

# ⚡ Scalable AI Processing

Traditional Architecture ❌

```text
User
 ↓
API Request
 ↓
AI Processing
 ↓
Timeout
```

Tender Live Architecture ✅

```text
User
 ↓
FastAPI
 ↓
Task Created
 ↓
Task ID Generated
 ↓
Response Returned
 ↓
Redis Queue
 ↓
Celery Worker
 ↓
AI Processing
```

Benefits:

✅ Non-blocking APIs

✅ Better Scalability

✅ Background Processing

✅ Faster User Experience

---

# 🔥 Features

## Tender Discovery

* Automated Monitoring
* Procurement Tracking
* Opportunity Discovery

## AI Document Intelligence

* PDF Analysis
* Text Extraction
* Requirement Identification

## Eligibility Intelligence

* Company Matching
* Qualification Analysis
* Opportunity Scoring

## AI Summaries

* Executive Summary
* Risk Assessment
* Recommendations

## Real-Time Updates

* Live Processing
* Streaming Events
* Dashboard Refresh

---

# 🛠 Technology Stack

## Frontend

```yaml
React
TypeScript
Tailwind CSS
Vite
```

## Backend

```yaml
Python
FastAPI
SQLAlchemy
JWT Authentication
```

## AI Engineering

```yaml
Google Gemini
Prompt Engineering
Agentic AI
Document Intelligence
Multi-Agent Systems
```

## Data Layer

```yaml
PostgreSQL
Redis
Celery
```

## Real-Time Layer

```yaml
Server Sent Events
StreamingResponse
```

---

# 📊 Project Statistics

```text
5 Specialized AI Agents

100+ Tender Documents Analyzed

500+ Pages Processed

Real-Time Event Streaming

Asynchronous AI Processing

Multi-Agent Workflow Architecture
```

---

## Prerequisites
- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/)
- Node.js (for local frontend development)
- Python 3.9+ (for local backend development)
## How to Run the Program (Docker - Recommended)
The easiest way to start the entire stack is using Docker Compose.
1. **Configure Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   *Edit `.env` to add your specific API keys (e.g., `GEMINI_API_KEY`, `OPENAI_API_KEY`).*
2. **Start the application:**
   From the root of the project, run:
   ```bash
   docker-compose up --build
   ```
   *(Add `-d` to run in detached mode).*
3. **Access the Application:**
   - **Frontend:** http://localhost:5173
   - **Backend API Docs (Swagger):** http://localhost:8000/docs
   - **Database (PostgreSQL):** `localhost:5432`
---
## How to Run Locally (Without Docker)
If you prefer to run the services individually on your local machine:
### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
*(Make sure you have a local PostgreSQL and Redis instance running).*
### 2. Optional Celery Workers
In a separate terminal (with the backend virtual environment activated):
```bash
cd backend
celery -A workers.celery_app.celery_instance worker --loglevel=info -Q celery -c 4
```

Celery workers are optional. By default, the FastAPI web service starts a
single-concurrency, PostgreSQL-backed task dispatcher. Discovery, document
analysis, eligibility analysis, and report generation are persisted as
`agent_tasks` rows and executed sequentially by the web service, so a separate
paid Render worker is not required. Pending work is recovered after a web
service restart. This is suitable for low-volume free-tier usage, but long AI
jobs can still be interrupted by a platform shutdown and should be retried
from the dashboard. Keep the Render web service at one instance unless the
dispatcher is replaced with a shared worker system; task claiming is designed
for the single-instance free-tier deployment.

## Production deployment

The frontend and backend are deployed separately:

- Vercel: set the project root to `frontend`, with `npm run build` and `dist` as the output directory.
- Render Web Service: use the `backend` directory and start with
  `uvicorn main:app --host 0.0.0.0 --port $PORT`.
- Render discovery worker:
  `celery -A workers.celery_app.celery_instance worker --loglevel=info -Q discovery -c 1`
- Render general worker:
  `celery -A workers.celery_app.celery_instance worker --loglevel=info -Q celery -c 4`

Required backend environment variables are `DATABASE_URL`, `REDIS_URL`,
`JWT_SECRET_KEY`, `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`,
`GEMINI_API_KEY` (or another configured AI provider), `UPLOAD_DIR`, and
`FRONTEND_URL`. Set `FRONTEND_URL` to the deployed Vercel origin, for example
`https://tender-live.vercel.app`. The frontend requires `VITE_API_URL` set to
the deployed backend origin, for example `https://tender-live-backend.onrender.com`.
Set `VITE_API_URL` in the Vercel Production environment (and Preview if preview
deployments should call the production API), then redeploy: Vite embeds this
value at build time. `FRONTEND_URL` accepts comma-separated origins; include
only trusted origins. The API also allows the listed localhost development
origins. CORS allows credentialed requests with authorization/JSON headers and
the API's GET, POST, PUT, PATCH, DELETE, OPTIONS, and HEAD methods.

To check the deployed service from a shell, first verify its health and CORS
preflight:

```bash
curl -i https://tender-live-backend.onrender.com/health
curl -i -X OPTIONS https://tender-live-backend.onrender.com/api/tasks/start \
  -H 'Origin: https://tender-live.vercel.app' \
  -H 'Access-Control-Request-Method: POST' \
  -H 'Access-Control-Request-Headers: authorization,content-type'
```

Then POST valid JSON to `/api/auth/login` or `/api/tasks/start` with an
authorized test account/token. A `401` is expected without valid credentials;
it confirms the request reached the API, unlike a network/CORS failure.
Unexpected backend exceptions are logged by the Render service and returned
as JSON `500` responses with CORS headers, so inspect the Render service logs
for their stack traces.

On Render, set `APP_ENV=production` and set `DATABASE_URL` to the connection
string for the existing Render PostgreSQL database (prefer the Render internal
connection URL for a service in the same region). Do not include
`postgresql+psycopg://` unless the `psycopg` driver is installed; this project
installs both `psycopg` 3 and `psycopg2-binary` to support either SQLAlchemy URL
driver. The backend verifies the configured database connection at process
startup and exits instead of silently switching production traffic to SQLite.
SQLite remains available for local development through
`LOCAL_DB_FALLBACK_URL=sqlite:///./dev.db` or by explicitly setting
`DATABASE_URL=sqlite:///./dev.db`. This change does not recreate or migrate the
production database.

The `/` and `/health` endpoints return backend status and can be used as the
Render health check. Uploaded files
are stored on the service filesystem, so production deployments that need files
to survive restarts should mount persistent storage or configure object storage.
### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at http://localhost:5173 and will proxy API requests to your local backend running on port 8000.

# 🚀 Future Roadmap

### Phase 1

* Live CPPP Integration
* Live GeM Integration

### Phase 2

* AI Bid Assistant
* Tender Recommendation Engine

### Phase 3

* Predictive Procurement Analytics
* Enterprise Intelligence Platform

### Phase 4

* Autonomous Procurement Copilot

---

# 👩‍💻 Team

## Yashasvi

### AI Engineer & Agentic AI Developer

Focused on:

* Agentic AI Architecture
* Multi-Agent Workflows
* Document Intelligence
* LLM Integration
* Prompt Engineering
* Eligibility Intelligence
* AI Orchestration

---

# 🎖 Innovation

Tender Live is not another tender listing platform.

It is an **AI Procurement Intelligence System** capable of:

✔ Understanding Documents

✔ Extracting Information

✔ Evaluating Eligibility

✔ Generating Insights

✔ Supporting Business Decisions

---

<div align="center">

## 🚀 Tender Live

### From Tender Discovery ➜ Tender Intelligence

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=700&size=20&duration=3000&pause=1000&color=F5B841&center=true&vCenter=true&width=700&lines=Businesses+Should+Win+Tenders;Not+Spend+Hours+Searching+For+Them" />

</div>
