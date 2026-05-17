import { GoogleGenAI } from "@google/genai";
import { Furniture, Theme } from "../types";
import { MOCK_FURNITURE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface RecommendationRequest {
  roomType: string;
  roomSize: string;
  style: Theme;
  budget?: number;
}

export const geminiService = {
  async getRoomRecommendations(req: RecommendationRequest) {
    try {
      const prompt = `Act as a premium interior designer. Suggest 3 pieces of furniture and a color palette for a ${req.roomType} space (${req.roomSize}) with a ${req.style} theme. 
      Limit suggestions to these categories: sofa, chair, table, lighting, decor.
      Return the response in JSON format:
      {
        "styleNotes": "Brief explanation of the design choice",
        "colorPalette": ["Hex code 1", "Hex code 2", "Hex code 3"],
        "suggestedFurnitureIds": ["Choose from: f1, f2, f3, f4 based on matching style"],
        "layoutTip": "One sentence layout advice"
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const data = JSON.parse(response.text || '{}');
      
      // Map suggested IDs to actual furniture objects, fallback to default if Gemini hallucinated IDs
      const furniture = (data.suggestedFurnitureIds || [])
        .map((id: string) => MOCK_FURNITURE.find(f => f.id === id))
        .filter(Boolean) as Furniture[];
      
      return {
        ...data,
        furniture
      };
    } catch (error) {
      console.error("Gemini Recommendation Error:", error);
      return null;
    }
  },

  async handleVoiceCommand(command: string) {
    try {
      const prompt = `The user said: "${command}". 
      Interpret this as an interior design action for a virtual staging app.
      Actions: ["ADD_ITEM", "CHANGE_COLOR", "SWITCH_THEME", "GET_SUGGESTIONS", "UNKNOWN"]
      Return JSON: { "action": "ACTION_NAME", "payload": "Extracted details like color name, furniture type, or theme" }`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      return JSON.parse(response.text || '{"action": "UNKNOWN"}');
    } catch (error) {
      return { action: "UNKNOWN" };
    }
  }
};
