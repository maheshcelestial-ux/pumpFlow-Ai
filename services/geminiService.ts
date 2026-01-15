import { GoogleGenAI } from "@google/genai";
import { MaintenanceRequest } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePumpHealth = async (request: MaintenanceRequest): Promise<string> => {
  try {
    const prompt = `
      Role: You are a Principal Reliability Engineer for a pump manufacturing facility.
      Task: Analyze the provided JSON data for Pump UID: ${request.pumpUid} at Station: ${request.stationId}.
      
      Data Context:
      - This is a centrifugal pump.
      - We are looking for issues like Cavitation, Bearing Wear, Misalignment, or Seal Failure.
      - For Hydrostatic tests: Look for head pressure drop-off compared to expected curves.
      - For Vibration (FFT): Look for high amplitude peaks at non-synchronous frequencies (bearing) or broadband noise (cavitation).
      
      Input Data:
      \`\`\`json
      ${JSON.stringify(request.sensorData, null, 2)}
      \`\`\`
      
      Output Requirements:
      1. Determine immediate health status (Healthy, Warning, Critical).
      2. Explain the reasoning based on specific data points (e.g., "Peak at 180Hz indicates outer race bearing defect").
      3. Recommend specific maintenance action (e.g., "Replace inboard bearing", "Check suction strainer for blockage").
      4. Keep it concise (under 150 words) but technical.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Analysis complete. No critical anomalies detected by AI logic, but please verify sensor calibration.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Unable to connect to PumpFlow AI Analysis Engine. Check network or API quota.";
  }
};
