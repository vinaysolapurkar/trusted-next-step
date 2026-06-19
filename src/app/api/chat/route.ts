import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { messages, personId } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY;
    const baseURL = process.env.OPENAI_API_KEY
      ? "https://api.openai.com/v1"
      : "https://api.deepseek.com/v1";

    if (!apiKey) {
      return NextResponse.json(
        { error: "No API key configured" },
        { status: 500 }
      );
    }

    const client = new OpenAI({
      apiKey,
      baseURL,
    });

    const systemPrompt = `You are TrustedNextStep's career guidance AI. You help people in India develop skills, find opportunities, and move toward their goals using AI tools.

Your approach:
- Focus on practical, low-cost steps people can take today
- Reference free resources (DIKSHA, SWAYAM, Google AI Essentials, etc.)
- Use the 6C framework (Cognition, Creativity, Curiosity, Collaboration, Communication, Convincing)
- Encourage tinkering and learning from small experiments
- Be encouraging but realistic

Keep responses concise and actionable. Use simple language.${personId ? ` You are currently helping someone with ID: ${personId}` : ""}`;

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_API_KEY ? "gpt-4o-mini" : "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return NextResponse.json({
      message: response.choices[0]?.message?.content || "I'm here to help!",
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response" },
      { status: 500 }
    );
  }
}
