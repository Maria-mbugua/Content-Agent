---
description: How to run the AI Content Pipeline Agent (Frontend and Backend)
---

# Running the AI Content Pipeline Agent

This workflow provides steps to start both the React frontend and the FastAPI backend.

## Prerequisites
- Ensure you have [Node.js](https://nodejs.org/) and [Python](https://www.python.org/) installed.
- Recommended: Set `/Users/mary/.gemini/antigravity/scratch/ai-content-pipeline-agent` as your active workspace.

## Steps

### 1. Start the Backend
Open a new terminal and run:
```bash
cd /Users/mary/.gemini/antigravity/scratch/ai-content-pipeline-agent/backend
source venv/bin/activate
python main.py
```

### 2. Start the Frontend
Open another terminal and run:
// turbo
```bash
cd /Users/mary/.gemini/antigravity/scratch/ai-content-pipeline-agent/ai-frontend
npm run dev
```

The frontend will typically be available at `http://localhost:5173`.
