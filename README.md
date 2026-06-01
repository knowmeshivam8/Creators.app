# CreatorOS 🚀

**CreatorOS** is an AI-powered digital twin for social media, built phone-first for iQOO devices and extended via the iQOO Office Kit. It learns a creator's unique voice, tracks trending topics, engages the audience, and identifies business/collaboration opportunities.

This repository contains the complete implementation for the **iQOO Hackathon**.

---

## 📂 Project Structure

* **[`docs/`](file:///c:/Users/MUKUL/Documents/iqoo%20hackathon/docs/)**: Hackathon planning documents, including:
  * [2-Day Hackathon Sprint Plan](file:///c:/Users/MUKUL/Documents/iqoo%20hackathon/docs/sprint_plan_2day.md) - Actionable milestones for App Dev and Backend/AI Engineer.
* **[`creatoros-app/`](file:///c:/Users/MUKUL/Documents/iqoo%20hackathon/creatoros-app/)**: Mobile client built with React Native and Expo, targeting Android 14+ (iQOO devices).
* **[`creatoros-backend/`](file:///c:/Users/MUKUL/Documents/iqoo%20hackathon/creatoros-backend/)**: AI and API backend service built with Python, FastAPI, and Anthropic Claude SDK.

---

## 🎯 MVP / Hackathon Demo Scope
The live demo highlights the "magic moments" of CreatorOS:
1. **Voice Mirror**: Live text profiling from a creator's past 3-5 posts.
2. **Content Draft Engine**: Prompt-to-post generation styled in the creator's voice.
3. **Trend Radar**: One-tap content drafting from trending audio/topics.
4. **Engagement Autopilot**: DM/comment classification and auto-reply suggestions.
5. **Office Kit Wireframe**: Large screen desktop extension presentation mock.

---

## 🛠️ Getting Started

### Backend Setup (Python / FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd creatoros-backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\Activate.ps1
   # macOS/Linux:
   source venv/bin/activate
   ```
3. Install the dependencies and configure the API key in `.env`:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the API:
   ```bash
   uvicorn app.main:app --reload
   ```

### App Setup (React Native / Expo)
1. Navigate to the mobile app directory:
   ```bash
   cd creatoros-app
   ```
2. Run the application:
   ```bash
   npm run android
   ```

---

## 📄 License
This project is built for the iQOO Hackathon and is proprietary.
