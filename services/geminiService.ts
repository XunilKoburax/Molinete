import { GoogleGenAI } from "@google/genai";
import { Sow, Farm } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const getAiAnalysis = async (prompt: string, sow: Sow | null, farm: Farm | null): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Error: La API_KEY no está configurada. Por favor, establece la variable de entorno.";
  }
  
  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `Eres un asistente veterinario experto en IA especializado en salud, reproducción y gestión de granjas porcinas.
    Analiza los datos proporcionados en el contexto de la pregunta del usuario.
    Proporciona consejos claros, concisos y prácticos.
    Formatea tu respuesta usando markdown para una mejor legibilidad.`;

    const contextData = {
        farm: farm ? { name: farm.name, geolocation: farm.geolocation } : null,
        sow: sow,
    };

    const fullPrompt = `
Datos de Contexto (JSON):
\`\`\`json
${JSON.stringify(contextData, null, 2)}
\`\`\`

Pregunta del Usuario:
"${prompt}"
`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
          systemInstruction: systemInstruction
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Ocurrió un error al contactar al asistente de IA: ${error.message}`;
    }
    return "Ocurrió un error desconocido al contactar al asistente de IA.";
  }
};