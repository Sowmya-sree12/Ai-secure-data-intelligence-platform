# AI Secure Data Intelligence Platform

## Overview

This project is a full-stack application that analyzes log files and detects sensitive information such as emails, passwords, API keys, and system errors. It also assigns a risk score and provides insights based on the detected issues.

---

## Features

* Log file upload (.log, .txt)
* Sensitive data detection (email, password, API key)
* Security issue detection (errors, failed logins)
* Risk scoring and classification
* AI-based insights (with fallback handling)

---

## Tech Stack

Frontend:
* Next.js (React-based)

Backend:
* Node.js
* Express.js

AI:
* Gemini API

---

## Project Structure

```
client/    → frontend
server/    → backend
```

---

## Workflow

1. User uploads a log file or enters text
2. Backend reads and parses the input
3. Detection engine scans for:

   * Emails
   * Passwords
   * API keys
   * Errors and failed logins
4. Findings are generated with risk levels
5. Risk score is calculated
6. AI generates summary and insights (fallback used if API fails)
7. Results are displayed on frontend

---

## Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### 2. Install dependencies

Frontend:

```
cd client
npm install
```

Backend:

```
cd server
npm install
```

---

### 3. Environment Variables

Create a `.env` file inside `server/` and add:

```
GEMINI_API_KEY=your_api_key_here
PORT=5000
```

---

### 4. Run the project

Start backend:

```
cd server
npm run dev
```

Start frontend:

```
cd client
npm run dev
```

---

## API Endpoint

POST `/api/analyze`

Request:

```
{
  "input_type": "log",
  "content": "log data"
}
```

Response:

```
{
  "summary": "...",
  "findings": [...],
  "risk_score": 10,
  "risk_level": "high",
  "insights": [...]
}
```

---
## Deployment

Frontend:
* Deployed on Vercel

Backend:
* Deployed on Render

---

## Demo
https://youtu.be/crDJdpu8ZSw

---

## Author
P Sowmya Sree
