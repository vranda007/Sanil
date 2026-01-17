
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initializing Gemini API with direct access to process.env.API_KEY as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateInternalMessage(patientName: string, notes: string): Promise<string> {
    if (!notes) return `Hello ${patientName}, hope you are doing well. Please let us know if you need any help.`;

    try {
      // Calling generateContent with separated systemInstruction for better response quality
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a WhatsApp follow-up for patient ${patientName} based on these notes: "${notes}"`,
        config: {
          systemInstruction: "You are a professional clinical assistant. Write a friendly, concise, and clear WhatsApp message for the patient. The message should be polite, caring, and professional. Avoid medical jargon if possible. Keep it under 200 characters.",
          temperature: 0.7,
        }
      });

      // Directly accessing the .text property from GenerateContentResponse
      return response.text || `Hello ${patientName}, regarding your visit: ${notes.slice(0, 50)}...`;
    } catch (error) {
      console.error("Gemini Error:", error);
      return `Hello ${patientName}, following up on your visit. Notes: ${notes.slice(0, 50)}`;
    }
  }
}

export const geminiService = new GeminiService();
