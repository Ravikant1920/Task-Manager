import { GoogleGenAI, Type } from "@google/genai";

// Assume process.env.API_KEY is available
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY not found. Please set the environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const suggestSubTasks = async (taskTitle: string): Promise<string[]> => {
  if (!API_KEY) {
    throw new Error("AI API key is not configured.");
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the main task "${taskTitle}", generate a list of 3 to 5 actionable sub-tasks.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subTasks: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: "An actionable sub-task.",
              },
              description: "A list of sub-tasks."
            },
          },
          required: ["subTasks"],
        },
      },
    });

    const jsonString = response.text;
    const parsed = JSON.parse(jsonString);
    
    if (parsed && Array.isArray(parsed.subTasks)) {
      return parsed.subTasks;
    }
    
    return [];

  } catch (error) {
    console.error("Error suggesting sub-tasks:", error);
    throw new Error("Failed to get suggestions from the AI.");
  }
};