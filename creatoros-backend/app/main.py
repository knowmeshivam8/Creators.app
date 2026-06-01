from fastapi import FastAPI, HTTPException, Body, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import uvicorn

from app.config import settings
from app.services.claude import claude_service

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for CreatorOS - AI-powered digital twin for creators."
)

# Enable CORS for React Native Expo development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- IN-MEMORY DATABASE FOR HACKATHON DEMO SPEED ---
# This ensures the backend runs instantly without PostgreSQL configuration,
# but can be easily mapped to SQL/Prisma database models.
mock_voice_profile = {
    "tone": "confident, educational, conversational, slightly humorous",
    "sentence_structure": "starts with punchy hooks, uses line breaks for readability, short paragraphs",
    "emoji_density": "high (average 2-3 per post)",
    "common_emojis": ["💡", "🚀", "🔥", "👇"],
    "cta_style": "ends with a question and a clear directive like 'Save this for later' or 'Comment your thoughts'",
    "vocabulary": ["framework", "playbook", "scale", "hack", "leverage"],
    "avoid_words": ["synergy", "deep-dive", "delve", "pioneering"]
}

mock_trends = [
    {
        "id": "trend-1",
        "title": "Sunset Aesthetic Reels",
        "category": "lifestyle",
        "platform": "instagram",
        "velocity": 340,
        "audio_track": "Warm Nights (Inst.) - Lofi Beats",
        "description": "Creators recording high-contrast warm sunset transitions with personal reflection text overlays."
    },
    {
        "id": "trend-2",
        "title": "NPU vs NPU Performance Comparison",
        "category": "tech",
        "platform": "youtube",
        "velocity": 210,
        "audio_track": "Original Sound - TechMinds",
        "description": "Side-by-side comparison of local AI task processing speeds, highlighting hardware neural cores."
    },
    {
        "id": "trend-3",
        "title": "Solopreneur Admin Grind",
        "category": "business",
        "platform": "twitter",
        "velocity": 180,
        "audio_track": "None",
        "description": "Threads expressing frustration about administrative overhead (answering comments, brand collabs) limiting creators."
    }
]

mock_leads = [
    {
        "id": "lead-1",
        "username": "rohan_runs",
        "message": "This morning routine looks fire. Where can I buy the hydration flask you showed?",
        "platform": "instagram",
        "lead_score": 9,
        "category": "customer_query",
        "intent_tags": ["Purchase Intent", "Flask Link"],
        "suggested_reply": "Hey Rohan! Glad you liked the routine. 🚀 You can grab the flask directly from the link in my bio. Code FIT10 gets you 10% off! 👇",
        "status": "new"
    },
    {
        "id": "lead-2",
        "username": "bold_agency_in",
        "message": "Hey Arjun, love your content! We represent a fitness brand launching in India next month. Let's do a sponsorship? Let me know pricing.",
        "platform": "instagram",
        "lead_score": 10,
        "category": "collab_enquiry",
        "intent_tags": ["Brand Collab", "Paid Sponsorship"],
        "suggested_reply": "Hey team! Appreciate the love. 🔥 I would love to explore this sponsorship. Drop me an email with your campaign goals at team@creator.os and let's coordinate! 👇",
        "status": "new"
    },
    {
        "id": "lead-3",
        "username": "shreya_creates",
        "message": "So awesome, I need to try that cold shower hack. Does it really help with morning focus?",
        "platform": "instagram",
        "lead_score": 5,
        "category": "fan_message",
        "intent_tags": ["Engagement", "FAQ"],
        "suggested_reply": "Hey Shreya! Yes, it is a gamechanger. ⚡ The first 30 seconds are tough, but the focus block afterwards is worth it! Let me know if you try it. 👇",
        "status": "new"
    }
]

# --- REQUEST SCHEMAS ---
class VoiceAnalysisRequest(BaseModel):
    posts: List[str]

class DraftGenerationRequest(BaseModel):
    prompt: str
    platform: str
    voice_profile: Optional[Dict[str, Any]] = None

class ReplyRequest(BaseModel):
    message_id: str
    reply_text: str

# --- ENDPOINTS ---
@app.get("/")
def read_root():
    return {
        "status": "online",
        "project": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "claude_connected": settings.ANTHROPIC_API_KEY != ""
    }

@app.post("/api/voice/analyze")
def analyze_voice(payload: VoiceAnalysisRequest):
    """
    Accepts a list of sample posts and triggers the Claude Analyzer.
    """
    if not payload.posts or len(payload.posts) == 0:
        raise HTTPException(status_code=400, detail="Please provide at least one post for analysis.")
    
    result = claude_service.analyze_voice(payload.posts)
    return {
        "success": True,
        "voice_profile": result
    }

@app.post("/api/generate")
def generate_drafts(payload: DraftGenerationRequest):
    """
    Generates 3 variations of posts for a target platform.
    Uses the provided voice profile or falls back to the mock default profile.
    """
    profile = payload.voice_profile or mock_voice_profile
    drafts = claude_service.generate_drafts(
        prompt=payload.prompt,
        voice_profile=profile,
        platform=payload.platform
    )
    return {
        "success": True,
        "platform": payload.platform,
        "drafts": drafts
    }

@app.get("/api/trends")
def get_trends(niche: Optional[str] = Query(None)):
    """
    Returns trending hashtags, audio tracks, and topics.
    """
    return {
        "success": True,
        "trends": mock_trends
    }

@app.get("/api/leads")
def get_leads():
    """
    Returns identified customer leads and collabs from comments/DMs.
    """
    return {
        "success": True,
        "leads": mock_leads
    }

@app.post("/api/inbox/reply")
def send_reply(payload: ReplyRequest):
    """
    Simulates sending an automated/approved reply to a commenter or DM sender.
    """
    for lead in mock_leads:
        if lead["id"] == payload.message_id:
            lead["status"] = "replied"
            lead["suggested_reply"] = payload.reply_text
            return {
                "success": True,
                "message": f"Successfully replied to @{lead['username']}",
                "updated_lead": lead
            }
    raise HTTPException(status_code=404, detail="Message/Lead not found.")

if __name__ == "__main__":
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=True)
