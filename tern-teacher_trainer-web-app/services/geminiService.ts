
import { GoogleGenAI, Type } from "@google/genai";
import type { Student, PerformanceData, AiAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAiRecommendations = async (student: Student, performanceData: PerformanceData[]): Promise<AiAnalysis> => {
    const prompt = `
    You are an expert Japanese language tutor AI for the TERN platform.
    Analyze the performance data for the student: ${student.name}.
    The data shows their scores across different modules (script, vocab, quizzes, voice). A lower score indicates a weaker area.
    Identify their top 2-3 weaknesses based on this data.
    For each weakness, suggest a specific, actionable learning activity or content piece that could exist on the TERN platform (e.g., 'Vocabulary Set: JLPT N4 Verbs', 'Reading Practice: Daily News Article', 'Quiz: Particles に vs で').
    Also provide a brief, encouraging rationale for each suggestion, explaining how it will help the student improve.

    Student Performance Data (last 4 weeks):
    ${JSON.stringify(performanceData, null, 2)}

    Return the response as a JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                      summary: { 
                        type: Type.STRING,
                        description: "A brief, one-sentence summary of the student's performance."
                      },
                      recommendations: {
                          type: Type.ARRAY,
                          description: "A list of recommendations for the student.",
                          items: {
                              type: Type.OBJECT,
                              properties: {
                                  weakness: { 
                                    type: Type.STRING,
                                    description: "Identified weakness (e.g., 'Difficulty with verb conjugations')"
                                  },
                                  suggestion: { 
                                    type: Type.STRING,
                                    description: "Suggested content or activity"
                                  },
                                  rationale: { 
                                    type: Type.STRING,
                                    description: "Why this suggestion will help the student."
                                  }
                              },
                              required: ["weakness", "suggestion", "rationale"]
                          }
                      }
                  },
                  required: ["summary", "recommendations"]
              }
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as AiAnalysis;
    } catch (error) {
        console.error("Error fetching AI recommendations:", error);
        return {
            summary: "Could not generate AI analysis at this time. Please ensure your API key is configured correctly.",
            recommendations: []
        };
    }
};
