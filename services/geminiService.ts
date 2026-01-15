
import { GoogleGenAI, Type } from "@google/genai";

export const generateRecipe = async (ingredient: string = "Jaggery Powder") => {
  // Always initialize GoogleGenAI with a named parameter.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest a healthy, easy recipe using ${ingredient}. Focus on how jaggery improves the flavor and nutrition.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
          instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
          cookTime: { type: Type.STRING }
        },
        required: ["title", "ingredients", "instructions", "cookTime"],
        propertyOrdering: ["title", "ingredients", "instructions", "cookTime"]
      }
    }
  });
  // Use .text property to access the generated text safely.
  return JSON.parse(response.text || '{}');
};

export const generateHeritageImage = async (prompt: string) => {
  // Always initialize GoogleGenAI with a named parameter.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: { aspectRatio: "16:9" }
    }
  });

  // Safe traversal of response parts to find the image data.
  if (response.candidates?.[0]?.content?.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  }
  return null;
};
