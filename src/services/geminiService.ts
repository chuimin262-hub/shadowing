import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface UserData {
  age: number;
  gender: string;
  height: number; // cm
  weight: number; // kg
  activityLevel: string;
  goals: string[];
  fitnessMetrics?: {
    pushups?: number;
    plankTime?: number;
    runTime?: string;
  };
}

export interface AssessmentResult {
  bmi: number;
  bmiCategory: string;
  dailyCalorieNeeds: number;
  healthScore: number;
  analysis: string;
  recommendations: {
    exercise: string[];
    nutrition: string[];
    lifestyle: string[];
  };
  postureAnalysis?: string;
}

export async function getAIAssessment(userData: UserData, imageBase64?: string): Promise<AssessmentResult> {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `
    Analyze the following physical data and provide a comprehensive health and fitness assessment.
    User Data: ${JSON.stringify(userData)}
    ${imageBase64 ? "An image of the user's posture is also provided for analysis." : ""}
    
    Please return the result in JSON format with the following structure:
    {
      "bmi": number,
      "bmiCategory": string,
      "dailyCalorieNeeds": number,
      "healthScore": number (0-100),
      "analysis": string (detailed summary),
      "recommendations": {
        "exercise": string[],
        "nutrition": string[],
        "lifestyle": string[]
      },
      "postureAnalysis": string (optional, only if image provided)
    }
  `;

  const parts: any[] = [{ text: prompt }];
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64.split(",")[1] || imageBase64,
      },
    });
  }

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          bmi: { type: Type.NUMBER },
          bmiCategory: { type: Type.STRING },
          dailyCalorieNeeds: { type: Type.NUMBER },
          healthScore: { type: Type.NUMBER },
          analysis: { type: Type.STRING },
          recommendations: {
            type: Type.OBJECT,
            properties: {
              exercise: { type: Type.ARRAY, items: { type: Type.STRING } },
              nutrition: { type: Type.ARRAY, items: { type: Type.STRING } },
              lifestyle: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["exercise", "nutrition", "lifestyle"],
          },
          postureAnalysis: { type: Type.STRING },
        },
        required: ["bmi", "bmiCategory", "dailyCalorieNeeds", "healthScore", "analysis", "recommendations"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
