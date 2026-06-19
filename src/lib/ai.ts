import OpenAI from "openai";

const DEEPSEEK_BASE_URL = "https://api.deepseek.com";

function getClient(): OpenAI {
  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("No AI API key configured (set DEEPSEEK_API_KEY or OPENAI_API_KEY)");

  const baseURL = process.env.DEEPSEEK_API_KEY ? DEEPSEEK_BASE_URL : "https://api.openai.com/v1";
  const model = process.env.DEEPSEEK_API_KEY ? "deepseek-chat" : "gpt-4o-mini";

  return Object.assign(new OpenAI({ apiKey, baseURL }), { _model: model });
}

function getModel(): string {
  return process.env.DEEPSEEK_API_KEY ? "deepseek-chat" : "gpt-4o-mini";
}

const SYSTEM_PROMPT = `You are a career guidance mentor for TrustedNextStep. You help people navigate the transition from pre-AI to post-AI work. Give simple, actionable, encouraging guidance. Support three paths: employment, self-employment, entrepreneurship. Keep language simple and culturally appropriate. Focus on small next steps.`;

// ─── generatePathfinderWeek ───────────────────────────────────────────────────

export interface PathfinderWeekContent {
  title: string;
  learning_step: string;
  practice_step: string;
  reflection_question: string;
  opportunity_step: string;
  capability_tag: string;
  dreyfus_stage: string;
}

export async function generatePathfinderWeek(
  profile: {
    name: string;
    sector?: string | null;
    goal_path?: string;
    city?: string | null;
    language?: string;
    headline?: string | null;
    summary?: string | null;
    skills?: unknown;
    sixC?: unknown;
  },
  weekNumber: number,
  previousFeedback?: string | null
): Promise<PathfinderWeekContent> {
  const client = getClient();

  const skillsSummary = Array.isArray(profile.skills)
    ? (profile.skills as Array<{ s: string; b: number; a: number }>).map((sk) => `${sk.s} (before:${sk.b}/after:${sk.a})`).join(", ")
    : profile.skills
    ? JSON.stringify(profile.skills)
    : "not specified";

  const feedbackNote = previousFeedback ? `\nThe person's recent feedback on their last week was: "${previousFeedback}". Adjust difficulty/topic accordingly.` : "";

  const prompt = `Generate a personalised Pathfinder week for week ${weekNumber} for this person:

Name: ${profile.name}
Sector: ${profile.sector ?? "not specified"}
Goal path: ${profile.goal_path ?? "employment"}
City: ${profile.city ?? "India"}
Language preference: ${profile.language ?? "en"}
Headline: ${profile.headline ?? ""}
Summary: ${profile.summary ?? ""}
Skills: ${skillsSummary}
${feedbackNote}

Return ONLY a valid JSON object (no markdown, no explanation) with these exact keys:
{
  "title": "Week ${weekNumber} title (short, engaging, 5-10 words)",
  "learning_step": "One concrete learning action for this week (1-2 sentences)",
  "practice_step": "One hands-on practice task (1-2 sentences)",
  "reflection_question": "One reflection question to journal or think about",
  "opportunity_step": "One local/online opportunity to explore or apply to",
  "capability_tag": "One of: Cog | Cre | Cur | Col | Com | Con",
  "dreyfus_stage": "One of: Novice | Adv. Beginner | Competent | Proficient | Expert"
}`;

  const response = await client.chat.completions.create({
    model: getModel(),
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    max_tokens: 600,
    temperature: 0.7,
  });

  const raw = response.choices[0]?.message?.content ?? "{}";

  // Strip markdown code fences if present
  const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();

  try {
    return JSON.parse(cleaned) as PathfinderWeekContent;
  } catch {
    return {
      title: `Week ${weekNumber}: Take the next step`,
      learning_step: "Spend 30 minutes exploring one free resource relevant to your goal.",
      practice_step: "Try one small task from what you learned and note what happened.",
      reflection_question: "What is the smallest action that would move you forward this week?",
      opportunity_step: "Search for one job, gig, or learning opportunity that matches your current skills.",
      capability_tag: "Cur",
      dreyfus_stage: "Adv. Beginner",
    };
  }
}

// ─── generateProfileInsight ───────────────────────────────────────────────────

export async function generateProfileInsight(profile: {
  name: string;
  sector?: string | null;
  goal_path?: string;
  headline?: string | null;
  summary?: string | null;
  before_text?: string | null;
  after_text?: string | null;
  skills?: unknown;
  threeI?: unknown;
}): Promise<string> {
  const client = getClient();

  const prompt = `Write a short employer insight (2-3 sentences, max 60 words) for this person's profile card. It should highlight their standout quality for a potential employer or collaborator. Be specific and honest.

Name: ${profile.name}
Sector: ${profile.sector ?? ""}
Goal: ${profile.goal_path ?? "employment"}
Headline: ${profile.headline ?? ""}
Summary: ${profile.summary ?? ""}
Before state: ${profile.before_text ?? ""}
After state: ${profile.after_text ?? ""}
Skills: ${JSON.stringify(profile.skills ?? [])}
3I (Integration/Integrity/Impact): ${JSON.stringify(profile.threeI ?? {})}

Return ONLY the insight text, no quotes, no labels.`;

  const response = await client.chat.completions.create({
    model: getModel(),
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    max_tokens: 120,
    temperature: 0.6,
  });

  return response.choices[0]?.message?.content?.trim() ?? "A motivated professional making real progress with AI tools.";
}

// ─── chatResponse ─────────────────────────────────────────────────────────────

export async function chatResponse(
  message: string,
  context?: {
    userName?: string;
    sector?: string;
    goal_path?: string;
    weekNumber?: number;
  }
): Promise<string> {
  const client = getClient();

  const contextNote = context
    ? `\nUser context: name=${context.userName ?? "unknown"}, sector=${context.sector ?? "unknown"}, goal=${context.goal_path ?? "employment"}, week=${context.weekNumber ?? 1}.`
    : "";

  const response = await client.chat.completions.create({
    model: getModel(),
    messages: [
      { role: "system", content: SYSTEM_PROMPT + contextNote },
      { role: "user", content: message },
    ],
    max_tokens: 400,
    temperature: 0.7,
  });

  return response.choices[0]?.message?.content?.trim() ?? "I am here to help. Could you tell me more about your goal?";
}
