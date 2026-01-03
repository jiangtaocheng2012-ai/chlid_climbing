
import { GoogleGenAI, Type } from "@google/genai";

export async function identifyPlantFromImage(base64Image: string): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = "识别这张图片中的植物。请提供植物的名称、学名、一段简短的介绍，以及一个适合告诉小朋友的有趣小知识（趣味科普）。请使用中文。";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            description: { type: Type.STRING },
            funFact: { type: Type.STRING }
          },
          required: ["name", "scientificName", "description", "funFact"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Plant identification error:", error);
    throw error;
  }
}
