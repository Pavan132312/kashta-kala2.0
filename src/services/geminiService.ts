import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface FurnitureDesign {
  id: string;
  name: string;
  description: string;
  estimatedPriceRange: string;
  materialsNeeded: string[];
  dimensions: string;
  category: string;
  popularity: number; // 0-100
  createdAt: string; // ISO string
}

export type DesignModel = 'gemini-3-flash-preview' | 'gemini-3.1-pro-preview';

export async function suggestFurnitureDesigns(query: string, modelAlias: DesignModel = 'gemini-3-flash-preview', style: string = 'Modern'): Promise<FurnitureDesign[]> {
  const prompt = `Suggest 4 ${style} furniture design ideas based on the following request: "${query}". 
  Provide details in JSON format including: name, description, estimatedPriceRange (e.g., "₹15,000 - ₹25,000"), materialsNeeded (list), dimensions (typical), popularity (a number from 0-100 reflecting typical demand), and category (the most relevant category from: Bed, Sofa, Cabinet, Dining Table, Chair, Wardrobe, Door, Office Desk).`;

  try {
    const response = await ai.models.generateContent({
      model: modelAlias,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              estimatedPriceRange: { type: Type.STRING },
              materialsNeeded: { type: Type.ARRAY, items: { type: Type.STRING } },
              dimensions: { type: Type.STRING },
              popularity: { type: Type.NUMBER },
              category: { type: Type.STRING },
            },
            required: ["name", "description", "estimatedPriceRange", "materialsNeeded", "dimensions", "popularity", "category"],
          },
        },
      },
    });

    const results = JSON.parse(response.text || "[]");
    return results.map((item: any, index: number) => ({
      ...item,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
      id: `ai-${query.replace(/\s+/g, '-')}-${index}-${Date.now()}`,
    }));
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    return [];
  }
}
