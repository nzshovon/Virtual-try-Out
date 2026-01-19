
import { GoogleGenAI } from "@google/genai";

export class GeminiStylistService {
  async tryOnOutfit(base64Image: string, outfitPrompt: string): Promise<string | null> {
    // Always create a fresh instance with process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: 'image/jpeg',
              },
            },
            {
              text: `HIGH-FIDELITY CLOTHING TRANSFORMATION:
              
              TASK: Replace the current outfit on the person in the photo with a new style described as: "${outfitPrompt}".
              
              CRITICAL CONSTRAINTS:
              1. IDENTITY PRESERVATION: Keep the person's face, skin tone, hair, hands, and facial features EXACTLY as they appear in the original photo. Do not change their identity.
              2. POSE & ANATOMY: Maintain the exact body pose, hand placement, and physical proportions of the person.
              3. LIGHTING MATCH: The new clothing must match the ambient lighting, shadows, and highlights of the original scene perfectly. If the light comes from the left, the highlights on the new fabric must be on the left.
              4. FABRIC REALISM: Render realistic fabric textures (leather grain, silk sheen, cotton matte, wool fiber). Add natural folds, creases, and draping that correspond to the body's movement and gravity in the current pose.
              5. SEAMLESS BLENDING: The edges of the clothing where they meet the skin (neckline, wrists, waist) must look natural and physically integrated.
              6. BACKGROUND: Keep the background as close to the original as possible.
              
              OUTPUT: Return ONLY the final high-resolution transformed image.`,
            },
          ],
        },
      });

      // Always iterate through parts to find the image data
      const candidates = response.candidates;
      if (candidates && candidates.length > 0) {
        const parts = candidates[0].content.parts;
        for (const part of parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      return null;
    } catch (error) {
      console.error("Gemini Error:", error);
      return null;
    }
  }
}

export const geminiService = new GeminiStylistService();
