// --- Gemini temporarily disabled for deployment safety ---
// import { GoogleGenAI, Type } from "@google/genai";
import type { Student, PerformanceData, AiAnalysis } from '../types';

// ✅ TEMP: disabled Gemini init to prevent runtime crash
// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAiRecommendations = async (
  student: Student,
  performanceData: PerformanceData[]
): Promise<AiAnalysis> => {

  // ✅ TEMP fallback response
  return {
    summary: `AI analysis temporarily disabled for ${student.name}.`,
    recommendations: [],
  };
};
