import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { API_BASE_URL } from '@/constants/design-tokens';

// --- Types ---
export interface VoiceProfile {
  tone: string;
  sentence_structure: string;
  emoji_density: string;
  common_emojis: string[];
  cta_style: string;
  vocabulary: string[];
  avoid_words: string[];
}

export interface Draft {
  variant: number;
  content: string;
  predicted_engagement: number;
}

export interface Trend {
  id: string;
  title: string;
  category: string;
  platform: string;
  velocity: number;
  audio_track: string;
  description: string;
}

export interface Lead {
  id: string;
  username: string;
  message: string;
  platform: string;
  lead_score: number;
  category: string;
  intent_tags: string[];
  suggested_reply: string;
  status: string;
}

interface AppState {
  // Onboarding
  onboardingComplete: boolean;
  connectedAccounts: string[];
  isAnalyzing: boolean;
  analysisProgress: number;

  // Voice Profile
  voiceProfile: VoiceProfile | null;

  // Draft Engine
  drafts: Draft[];
  isGenerating: boolean;
  selectedPlatform: string;

  // Trends
  trends: Trend[];
  isTrendsLoading: boolean;

  // Leads / Inbox
  leads: Lead[];
  isLeadsLoading: boolean;

  // Actions
  connectAccount: (platform: string) => void;
  analyzeVoice: (posts: string[]) => Promise<void>;
  generateDrafts: (prompt: string, platform: string) => Promise<void>;
  fetchTrends: () => Promise<void>;
  fetchLeads: () => Promise<void>;
  sendReply: (messageId: string, replyText: string) => Promise<void>;
  completeOnboarding: () => void;
  setSelectedPlatform: (platform: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// --- Mock data for offline fallback ---
const MOCK_VOICE_PROFILE: VoiceProfile = {
  tone: "confident, educational, conversational, slightly humorous",
  sentence_structure: "starts with punchy hooks, uses line breaks for readability, short paragraphs",
  emoji_density: "high (average 2-3 per post)",
  common_emojis: ["💡", "🚀", "🔥", "👇"],
  cta_style: "ends with a question and a clear directive like 'Save this for later'",
  vocabulary: ["framework", "playbook", "scale", "hack", "leverage"],
  avoid_words: ["synergy", "deep-dive", "delve", "pioneering"],
};

const MOCK_DRAFTS: Draft[] = [
  {
    variant: 1,
    content: "My morning routine is what makes or breaks my day. 🌅\n\n1. Hydrate first thing (500ml water)\n2. 15 mins of breathwork & alignment\n3. Write down top 3 goals\n\nHow do you kickstart your mornings? 👇 Let me know!",
    predicted_engagement: 88,
  },
  {
    variant: 2,
    content: "Win the morning, win the day. 🚀 Here is the exact morning routine I use to stay productive as a creator:\n\n- No phone for the first 30 mins (gamechanger!)\n- Cold shower to wake up\n- Focus block on core content\n\nWhat is one non-negotiable in your morning? Comment below! 🔥",
    predicted_engagement: 92,
  },
  {
    variant: 3,
    content: "Your morning routine doesn't need to be 3 hours long to be effective. 💡\n\nConsistency > Complexity. Keep it simple, get it done.\n\nDrop a ⚡ if you are ready to crush this week!",
    predicted_engagement: 85,
  },
];

const MOCK_TRENDS: Trend[] = [
  { id: "trend-1", title: "Sunset Aesthetic Reels", category: "lifestyle", platform: "instagram", velocity: 340, audio_track: "Warm Nights (Inst.) - Lofi Beats", description: "Creators recording high-contrast warm sunset transitions with personal reflection text overlays." },
  { id: "trend-2", title: "NPU Performance Comparison", category: "tech", platform: "youtube", velocity: 210, audio_track: "Original Sound - TechMinds", description: "Side-by-side comparison of local AI task processing speeds, highlighting hardware neural cores." },
  { id: "trend-3", title: "Solopreneur Admin Grind", category: "business", platform: "twitter", velocity: 180, audio_track: "None", description: "Threads about administrative overhead limiting creators." },
  { id: "trend-4", title: "AI-Powered Workflows", category: "tech", platform: "linkedin", velocity: 290, audio_track: "None", description: "Showcasing how creators use AI tools to automate content creation and engagement." },
  { id: "trend-5", title: "Day In My Life Vlogs", category: "lifestyle", platform: "youtube", velocity: 155, audio_track: "Chill Vibes - LoFi Producer", description: "Authentic day-in-the-life vlogs with minimal editing and raw storytelling." },
];

const MOCK_LEADS: Lead[] = [
  { id: "lead-1", username: "rohan_runs", message: "This morning routine looks fire. Where can I buy the hydration flask you showed?", platform: "instagram", lead_score: 9, category: "customer_query", intent_tags: ["Purchase Intent", "Flask Link"], suggested_reply: "Hey Rohan! Glad you liked the routine. 🚀 You can grab the flask directly from the link in my bio. Code FIT10 gets you 10% off! 👇", status: "new" },
  { id: "lead-2", username: "bold_agency_in", message: "Hey Arjun, love your content! We represent a fitness brand launching in India next month. Let's do a sponsorship?", platform: "instagram", lead_score: 10, category: "collab_enquiry", intent_tags: ["Brand Collab", "Paid Sponsorship"], suggested_reply: "Hey team! Appreciate the love. 🔥 I would love to explore this sponsorship. Drop me an email with your campaign goals at team@creator.os and let's coordinate! 👇", status: "new" },
  { id: "lead-3", username: "shreya_creates", message: "So awesome, I need to try that cold shower hack. Does it really help with morning focus?", platform: "instagram", lead_score: 5, category: "fan_message", intent_tags: ["Engagement", "FAQ"], suggested_reply: "Hey Shreya! Yes, it is a gamechanger. ⚡ The first 30 seconds are tough, but the focus block afterwards is worth it! Let me know if you try it. 👇", status: "new" },
];

const SAMPLE_POSTS = [
  "Rise and grind 🌅 My non-negotiable morning routine:\n\n1. 5:30 AM alarm — no snooze\n2. 500ml water + lemon\n3. 20 min workout\n4. Journal 3 wins from yesterday\n\nThis framework literally changed my life. What's YOUR morning look like? 👇",
  "Hot take: You don't need 10K followers to start monetizing 🔥\n\nI made my first $500 with just 800 engaged followers. Here's the playbook:\n\n• Niche down HARD\n• Build ONE digital product\n• Leverage DMs (they're underrated)\n\nSave this for later 💡",
  "Just wrapped a collab with an incredible brand 🚀\n\nReminder: brands don't pay for followers. They pay for TRUST.\n\nBuild trust. Scale impact. The money follows.\n\nWho's working on a brand deal right now? Drop a 🙋 below!"
];

// --- Provider ---
export function AppProvider({ children }: { children: ReactNode }) {
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [connectedAccounts, setConnectedAccounts] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [voiceProfile, setVoiceProfile] = useState<VoiceProfile | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('instagram');
  const [trends, setTrends] = useState<Trend[]>([]);
  const [isTrendsLoading, setIsTrendsLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLeadsLoading, setIsLeadsLoading] = useState(false);

  const connectAccount = useCallback((platform: string) => {
    setConnectedAccounts((prev) => prev.includes(platform) ? prev : [...prev, platform]);
  }, []);

  const analyzeVoice = useCallback(async (posts: string[]) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setAnalysisProgress((p) => {
        if (p >= 95) { clearInterval(interval); return 95; }
        return p + Math.random() * 15;
      });
    }, 300);

    try {
      const res = await fetch(`${API_BASE_URL}/api/voice/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ posts }),
      });
      const data = await res.json();
      setVoiceProfile(data.voice_profile ?? MOCK_VOICE_PROFILE);
    } catch {
      // Fallback to mock
      await new Promise((r) => setTimeout(r, 2000));
      setVoiceProfile(MOCK_VOICE_PROFILE);
    } finally {
      clearInterval(interval);
      setAnalysisProgress(100);
      setTimeout(() => setIsAnalyzing(false), 500);
    }
  }, []);

  const generateDrafts = useCallback(async (prompt: string, platform: string) => {
    setIsGenerating(true);
    setDrafts([]);
    try {
      const res = await fetch(`${API_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, platform, voice_profile: voiceProfile }),
      });
      const data = await res.json();
      setDrafts(data.drafts ?? MOCK_DRAFTS);
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
      setDrafts(MOCK_DRAFTS);
    } finally {
      setIsGenerating(false);
    }
  }, [voiceProfile]);

  const fetchTrends = useCallback(async () => {
    setIsTrendsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/trends`);
      const data = await res.json();
      setTrends(data.trends ?? MOCK_TRENDS);
    } catch {
      setTrends(MOCK_TRENDS);
    } finally {
      setIsTrendsLoading(false);
    }
  }, []);

  const fetchLeads = useCallback(async () => {
    setIsLeadsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/leads`);
      const data = await res.json();
      setLeads(data.leads ?? MOCK_LEADS);
    } catch {
      setLeads(MOCK_LEADS);
    } finally {
      setIsLeadsLoading(false);
    }
  }, []);

  const sendReply = useCallback(async (messageId: string, replyText: string) => {
    try {
      await fetch(`${API_BASE_URL}/api/inbox/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message_id: messageId, reply_text: replyText }),
      });
    } catch { /* silent */ }
    // Optimistically update local state
    setLeads((prev) =>
      prev.map((l) =>
        l.id === messageId ? { ...l, status: 'replied', suggested_reply: replyText } : l,
      ),
    );
  }, []);

  const completeOnboarding = useCallback(() => {
    setOnboardingComplete(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        onboardingComplete,
        connectedAccounts,
        isAnalyzing,
        analysisProgress,
        voiceProfile,
        drafts,
        isGenerating,
        selectedPlatform,
        trends,
        isTrendsLoading,
        leads,
        isLeadsLoading,
        connectAccount,
        analyzeVoice,
        generateDrafts,
        fetchTrends,
        fetchLeads,
        sendReply,
        completeOnboarding,
        setSelectedPlatform,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export { SAMPLE_POSTS };
