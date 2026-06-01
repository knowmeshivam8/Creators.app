import json
from typing import List, Dict, Any
from anthropic import Anthropic
from app.config import settings

class ClaudeService:
    def __init__(self):
        # In a real hackathon, we initialize the client with the api key
        # If API key is not set, we run in demo/fallback mode
        self.api_key = settings.ANTHROPIC_API_KEY
        if self.api_key:
            self.client = Anthropic(api_key=self.api_key)
        else:
            self.client = None

    def analyze_voice(self, posts: List[str]) -> Dict[str, Any]:
        """
        Analyzes a list of posts from the creator and extracts writing style, 
        emoji density, formatting patterns, CTAs, and overall tone.
        Returns a structured JSON representing the Voice Profile.
        """
        if not self.client:
            # Fallback mock voice profile if no API key is provided
            return {
                "tone": "enthusiastic, casual, educational",
                "sentence_structure": "short, punchy sentences, uses line breaks for readability",
                "emoji_density": "high (2-3 per paragraph)",
                "common_emojis": ["🚀", "💡", "🔥", "👇"],
                "cta_style": "direct question followed by 'comment below' or 'link in bio'",
                "vocabulary": ["hustle", "growth", "build", "strategy", "creator"],
                "avoid_words": ["synergy", "paradigm shift", "corporate speak"]
            }

        posts_block = "\n---\n".join([f"POST {i+1}:\n{post}" for i, post in enumerate(posts)])
        
        system_prompt = (
            "You are an expert linguistic profiling AI. Your task is to analyze the writing style of "
            "the provided social media posts and output a structured JSON profiling the creator's voice. "
            "You must return ONLY a raw valid JSON object with the following keys: "
            "'tone' (comma-separated descriptors), 'sentence_structure' (description), 'emoji_density' "
            "(low/medium/high with explanation), 'common_emojis' (list), 'cta_style' (how they ask for action), "
            "'vocabulary' (list of signature words), 'avoid_words' (corporate speak or words they do not use). "
            "Do not include markdown tags like ```json or any other text before or after the JSON."
        )

        user_content = f"Analyze the following posts to construct the Voice Profile:\n\n{posts_block}"

        try:
            message = self.client.messages.create(
                model="claude-3-5-sonnet-20241022",
                max_tokens=1500,
                temperature=0.2,
                system=system_prompt,
                messages=[
                    {"role": "user", "content": user_content}
                ]
            )
            response_text = message.content[0].text.strip()
            # Clean up potential markdown formatting block wrapper if Claude outputs it anyway
            if response_text.startswith("```"):
                lines = response_text.split("\n")
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines[-1].startswith("```"):
                    lines = lines[:-1]
                response_text = "\n".join(lines).strip()
                
            return json.loads(response_text)
        except Exception as e:
            # Return custom error dictionary or fallback
            return {"error": f"Failed to analyze voice: {str(e)}", "fallback": True}

    def generate_drafts(self, prompt: str, voice_profile: Dict[str, Any], platform: str) -> List[Dict[str, Any]]:
        """
        Generates 3 drafts/variations for a given platform based on a brief prompt 
        and the structured voice profile of the creator.
        """
        if not self.client:
            # Fallback mock drafts if no API key is provided
            return [
                {
                    "variant": 1,
                    "content": f"My morning routine is what makes or breaks my day. 🌅\n\n1. Hydrate first thing (500ml water)\n2. 15 mins of breathwork & alignment\n3. Write down top 3 goals\n\nHow do you kickstart your mornings? 👇 Let me know!",
                    "predicted_engagement": 88
                },
                {
                    "variant": 2,
                    "content": f"Win the morning, win the day. 🚀 Here is the exact morning routine I use to stay productive as a creator:\n\n- No phone for the first 30 mins (gamechanger!)\n- Cold shower to wake up the NPU (human version)\n- Focus block on core content\n\nWhat is one non-negotiable in your morning? Comment below! 🔥",
                    "predicted_engagement": 92
                },
                {
                    "variant": 3,
                    "content": f"Your morning routine doesn't need to be 3 hours long to be effective. 💡\n\nConsistency > Complexity. Keep it simple, get it done.\n\nDrop a ⚡ if you are ready to crush this week!",
                    "predicted_engagement": 85
                }
            ]

        voice_context = json.dumps(voice_profile, indent=2)
        system_prompt = (
            f"You are the digital twin AI of a social media creator. You generate posts that sound EXACTLY like them.\n"
            f"Use their Voice Profile for formatting, emoji usage, CTAs, sentence structure, and vocabulary:\n"
            f"{voice_context}\n\n"
            f"Your output must be a raw JSON array containing exactly 3 distinct draft objects. "
            f"Each object must have these keys: 'variant' (integer 1-3), 'content' (the post content), and "
            f"'predicted_engagement' (integer 60-100 indicating performance prediction based on profile fit).\n"
            f"Write the drafts specifically for the platform: '{platform}'. "
            f"Do not include markdown tags like ```json or any other text before or after the JSON."
        )

        user_content = f"Create a post with this brief/topic: '{prompt}'"

        try:
            message = self.client.messages.create(
                model="claude-3-5-sonnet-20241022",
                max_tokens=2000,
                temperature=0.7,
                system=system_prompt,
                messages=[
                    {"role": "user", "content": user_content}
                ]
            )
            response_text = message.content[0].text.strip()
            if response_text.startswith("```"):
                lines = response_text.split("\n")
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines[-1].startswith("```"):
                    lines = lines[:-1]
                response_text = "\n".join(lines).strip()
            return json.loads(response_text)
        except Exception as e:
            return [{"error": f"Failed to generate drafts: {str(e)}", "fallback": True}]

    def classify_and_reply(self, message_text: str, voice_profile: Dict[str, Any]) -> Dict[str, Any]:
        """
        Classifies incoming comments or DMs into: fan_message, collab_enquiry, customer_query, spam.
        Scores lead intent (1-10) and drafts an automated reply in the creator's voice.
        """
        if not self.client:
            # Fallback mock lead classification
            return {
                "category": "collab_enquiry",
                "lead_score": 9,
                "intent_tags": ["Sponsorship", "Brand Deal"],
                "suggested_reply": "Hey! Thanks for reaching out. 🚀 This sounds super exciting. Drop me an email at team@creator.os with details and let's make it happen!",
                "explanation": "High intent brand deal inquiry mentioning pricing and sponsorship."
            }

        voice_context = json.dumps(voice_profile, indent=2)
        system_prompt = (
            f"You are the digital twin assistant of a creator. You triage incoming messages and draft replies.\n"
            f"Creator's Voice Profile:\n{voice_context}\n\n"
            f"Your output must be a raw JSON object containing the following keys:\n"
            f"- 'category': one of ['fan_message', 'collab_enquiry', 'customer_query', 'spam']\n"
            f"- 'lead_score': integer (1-10) indicating business value / purchase intent. High score (7+) is a warm lead.\n"
            f"- 'intent_tags': list of tags (e.g. ['FAQ', 'Pricing', 'Praise', 'Spam'])\n"
            f"- 'suggested_reply': automated reply drafted in the creator's voice style\n"
            f"- 'explanation': brief reasoning for the classification\n"
            f"Do not include markdown tags like ```json or any other text before or after the JSON."
        )

        try:
            message = self.client.messages.create(
                model="claude-3-5-sonnet-20241022",
                max_tokens=1000,
                temperature=0.3,
                system=system_prompt,
                messages=[
                    {"role": "user", "content": f"Message: \"{message_text}\""}
                ]
            )
            response_text = message.content[0].text.strip()
            if response_text.startswith("```"):
                lines = response_text.split("\n")
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines[-1].startswith("```"):
                    lines = lines[:-1]
                response_text = "\n".join(lines).strip()
            return json.loads(response_text)
        except Exception as e:
            return {"error": f"Failed to classify message: {str(e)}", "fallback": True}

claude_service = ClaudeService()
