
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, ItineraryItem } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateItinerary(prefs: UserPreferences): Promise<ItineraryItem[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a smart, time-optimized Disney World itinerary for a ${prefs.ageGroup} visitor staying for ${prefs.duration} hours, focusing on ${prefs.preference} attractions. Include a mix of rides, meals, and shows. Provide 6 sequential items throughout the day.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING, description: "Time of the activity" },
              activity: { type: Type.STRING, description: "What to do" },
              tip: { type: Type.STRING, description: "A pro tip for efficiency or sustainability" }
            },
            required: ["time", "activity", "tip"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to generate itinerary:", error);
    // Fallback if API fails or isn't configured
    return [
      { time: "09:00 AM", activity: "Rope Drop at Magic Kingdom", tip: "Arrive 30 mins early to beat the crowd." },
      { time: "11:30 AM", activity: "Early Lunch at Be Our Guest", tip: "Pre-order on the app to save 20 mins." },
      { time: "02:00 PM", activity: "Seven Dwarfs Mine Train", tip: "Wait times drop slightly during the parade." },
      { time: "04:30 PM", activity: "Mickey's PhilharMagic", tip: "Great place to cool off in the AC." },
      { time: "07:00 PM", activity: "Dinner at Cosmic Ray's", tip: "Check for mobile ordering slots early." },
      { time: "09:00 PM", activity: "Happily Ever After Fireworks", tip: "Stand near the train station for a quick exit." }
    ];
  }
}
