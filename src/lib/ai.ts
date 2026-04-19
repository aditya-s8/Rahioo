import OpenAI from "openai";
import { ItineraryPayload } from "@/types/trip";

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

function tryParseAssistantJson(text: string) {
  const trimmed = text.trim();
  const unfenced = trimmed.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
  return JSON.parse(unfenced) as Partial<ItineraryPayload>;
}

export async function generateItinerary(
  source: string,
  destination: string,
  base: ItineraryPayload,
  budget: number
): Promise<ItineraryPayload> {
  if (!client) return { ...base, estimatedCost: Math.min(base.estimatedCost, budget) };

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a luxury travel concierge. Reply ONLY with JSON (no prose) matching keys: route (string), days (number), estimatedCost (number INR), hiddenGems (string[3]), savingsTips (string[3]), travelTips (string[3])."
        },
        {
          role: "user",
          content: `Trip ${source} to ${destination}, total budget INR ${budget}.`
        }
      ],
      temperature: 0.55
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) return base;
    const parsed = tryParseAssistantJson(text);
    return {
      ...base,
      route: parsed.route ?? base.route,
      days: typeof parsed.days === "number" ? parsed.days : base.days,
      estimatedCost:
        typeof parsed.estimatedCost === "number" ? Math.min(parsed.estimatedCost, budget) : Math.min(base.estimatedCost, budget),
      hiddenGems: parsed.hiddenGems ?? base.hiddenGems,
      savingsTips: parsed.savingsTips ?? base.savingsTips,
      travelTips: parsed.travelTips ?? base.travelTips
    };
  } catch {
    return { ...base, estimatedCost: Math.min(base.estimatedCost, budget) };
  }
}
