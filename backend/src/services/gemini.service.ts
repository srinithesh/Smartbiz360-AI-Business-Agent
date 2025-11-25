import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config';

const genAI = new GoogleGenerativeAI(config.geminiApiKey || '');

export const generateBehavioralQuestions = async (topic: string): Promise<{ question: string; options: string[] }[]> => {
  if (!topic || topic.length < 5) {
    throw new Error("Topic must be at least 5 characters long.");
  }

  try {
    if (!config.geminiApiKey) {
      console.warn("Gemini API key not found. Using fallback questions.");
      return getFallbackQuestions(topic);
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate 3 behavioral authentication questions based on the topic "${topic}". 
        For each question, provide 4 distinct options. 
        Return ONLY a valid JSON array of objects with "question" and "options" keys. 
        Example: [{"question": "...", "options": ["...", "...", "...", "..."]}]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from potential markdown code blocks
    const jsonMatch = text.match(/\[.*\]/s);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error("Failed to parse AI response");
    }
  } catch (error) {
    console.error("AI generation failed:", error);
    return getFallbackQuestions(topic);
  }
};

export const chatWithContext = async (userMessage: string, contextData: string): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
        You are SmartBiz AI, an intelligent business assistant.
        
        CONTEXT DATA FROM DATABASE:
        ${contextData}
        
        USER QUESTION:
        "${userMessage}"
        
        INSTRUCTIONS:
        1. Answer the user's question based strictly on the provided CONTEXT DATA.
        2. If the answer is not in the context, say "I don't have that information right now."
        3. Be concise, professional, and helpful.
        4. Format your response in plain text or simple markdown.
        `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini chat failed:", error);
    return "I'm having trouble connecting to my brain right now. Please try again.";
  }
};

const getFallbackQuestions = (topic: string) => {
  return [
    {
      question: `Which of these relates most to "${topic}" for you?`,
      options: ["Option A", "Option B", "Option C", "Option D"]
    },
    {
      question: "Who is closest to you?",
      options: ["Mother", "Father", "Sibling", "Best Friend"]
    },
    {
      question: "Which meal do you prefer?",
      options: ["Breakfast", "Lunch", "Dinner", "Snacks"]
    }
  ];
};
