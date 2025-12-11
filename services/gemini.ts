import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BrandIdentity } from "../types";

export const checkApiKey = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
    return await window.aistudio.hasSelectedApiKey();
  }
  return false;
};

export const promptApiKeySelection = async (): Promise<void> => {
  if (window.aistudio && window.aistudio.openSelectKey) {
    await window.aistudio.openSelectKey();
  } else {
    console.error("AI Studio API Key selection not available.");
  }
};

const getClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateBrandStrategy = async (companyName: string, mission: string): Promise<BrandIdentity> => {
  const ai = getClient();
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      palette: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            hex: { type: Type.STRING, description: "Hex color code (e.g., #FFFFFF)" },
            name: { type: Type.STRING, description: "Creative name for the color" },
            usage: { type: Type.STRING, description: "When to use this color (e.g., Primary background, Accent)" },
          },
          required: ["hex", "name", "usage"]
        },
        description: "A cohesive 5-color palette."
      },
      typography: {
        type: Type.OBJECT,
        properties: {
          headerFont: { type: Type.STRING, description: "Name of a Google Font for headers" },
          bodyFont: { type: Type.STRING, description: "Name of a Google Font for body text" },
          reasoning: { type: Type.STRING, description: "Why these fonts work together and fit the brand" }
        },
        required: ["headerFont", "bodyFont", "reasoning"]
      },
      logoPrompt: { type: Type.STRING, description: "A detailed, descriptive prompt for an AI image generator to create a modern, professional primary logo. Do not include text in the prompt description unless it is abstract shapes." },
      secondaryPrompt: { type: Type.STRING, description: "A detailed prompt for a secondary mark, icon, or pattern." },
      brandVoice: { type: Type.STRING, description: "A paragraph describing the brand's tone of voice and personality." }
    },
    required: ["palette", "typography", "logoPrompt", "secondaryPrompt", "brandVoice"]
  };

  const prompt = `Act as a world-class brand strategist. Create a comprehensive brand identity for a company named "${companyName}". 
  
  Mission/Description: "${mission}"
  
  Provide a color palette, typography recommendations (Google Fonts), specific image generation prompts for a logo and secondary mark, and a definition of the brand voice.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: schema,
      temperature: 0.7,
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as BrandIdentity;
  }
  
  throw new Error("Failed to generate brand strategy");
};

export const generateBrandImage = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  // Using gemini-3-pro-image-preview for high quality logos
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: "1K"
      }
    }
  });

  // Extract image
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
};