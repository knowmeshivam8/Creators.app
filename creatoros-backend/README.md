# CreatorOS — Python AI Backend

This is the FastAPI backend for **CreatorOS**, built to provide the AI features (Voice Mirror profiling, Content generation, Lead categorization, and Trends mock API) for the 2-day hackathon.

## 🚀 Getting Started

### 1. Prerequisites
Make sure you have Python 3.10+ installed.

### 2. Set Up Virtual Environment
Create a virtual environment and activate it:
```bash
# Navigate to backend directory
cd creatoros-backend

# Create virtual environment
python -m venv venv

# Activate on Windows (PowerShell)
.\venv\Scripts\Activate.ps1

# Activate on macOS/Linux
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configuration
Rename or edit the `.env` file to configure your credentials:
```env
PORT=8000
HOST=0.0.0.0
# Add your Anthropic API Key for live Claude generations
ANTHROPIC_API_KEY=your_claude_api_key_here
```
> **Note:** If `ANTHROPIC_API_KEY` is left blank, the backend operates in **Demo Mode**, serving high-fidelity simulated/cached AI responses. This ensures the frontend will run and display data even without an active Claude account.

### 5. Run the Server
Run the FastAPI development server with auto-reload:
```bash
python app/main.py
```
Or use uvicorn:
```bash
uvicorn app.main:app --reload --port 8000
```

Once running, you can access:
* **Interactive Swagger API Docs:** http://127.0.0.1:8000/docs
* **API Redoc Docs:** http://127.0.0.1:8000/redoc
* **Health Check Endpoint:** http://127.0.0.1:8000/

---

## 🛣️ API Endpoints

### 🔐 Root / Health Check
* **`GET /`** — Confirms server status and Claude API connection status.

### 🎙️ Voice Mirror
* **`POST /api/voice/analyze`**
  * Parses a list of previous post strings to build a writing style voice profile JSON.
  * *Request Body:* `{"posts": ["post 1 body...", "post 2 body..."]}`

### ✍️ Content Draft Engine
* **`POST /api/generate`**
  * Generates 3 platform-tailored post drafts based on a text prompt and an optional voice profile.
  * *Request Body:* `{"prompt": "morning routine", "platform": "instagram", "voice_profile": {...}}`

### ⚡ Trend Radar
* **`GET /api/trends`**
  * Returns active trending topics, hashtags, audio velocity.

### 📥 Engagement Inbox & Lead Identifier
* **`GET /api/leads`**
  * Returns identified leads grouped by transaction intent (Collab, Purchase, General).
* **`POST /api/inbox/reply`**
  * Simulates sending a reply.
  * *Request Body:* `{"message_id": "lead-1", "reply_text": "Approved reply body..."}`
