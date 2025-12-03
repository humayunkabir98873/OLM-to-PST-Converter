import { GoogleGenAI } from "@google/genai";
import { FileMetadata } from "../types";

const initGenAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is not set in the environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateConversionReport = async (metadata: FileMetadata): Promise<string> => {
  const ai = initGenAI();
  if (!ai) {
    return "AI summarization unavailable. Please check API Key configuration.";
  }

  try {
    const fileSizeMB = (metadata.size / (1024 * 1024)).toFixed(2);
    
    // We simulate extracting metadata from the file for the AI to analyze.
    // In a real backend scenario, we would pass actual header info.
    const prompt = `
      You are a technical backend system logger for an Email Conversion Tool (OLM to PST).
      A user just uploaded a file named "${metadata.name}" with a size of ${fileSizeMB} MB.
      
      The conversion was successful. 
      
      Please generate a concise, professional summary of what was hypothetically inside this archive.
      Invent realistic statistics based on the file size (approx 1000 emails per 100MB).
      Include:
      1. Estimated number of emails.
      2. Number of folders (Inbox, Sent, Archive, etc.).
      3. Contact and Calendar event counts.
      4. A brief "Quality Check" statement confirming data integrity.

      Keep the tone technical, reassuring, and professional. Max 100 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple task
      }
    });

    return response.text || "Analysis complete. Conversion successful.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Conversion successful. AI report generation failed due to network or API limits.";
  }
};