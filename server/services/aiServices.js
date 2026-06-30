import { ChatOpenAI } from "@langchain/openai";

export const analyzeResume = async (text) => {
    try {
        const llm = new ChatOpenAI({
            apiKey: process.env.OPENAI_API_KEY,
            model: "gpt-4o-mini",
            temperature: 0.2,
        });

        const prompt = `
You are an ATS resume analyzer.

Analyze the resume below and return ONLY valid JSON:

{
  "atsScore": number (0-100),
  "skills": [string],
  "strengths": [string],
  "weaknesses": [string],
  "suggestions": [string]
}

Resume:
${text}
`;

        const response = await llm.invoke(prompt);

        return JSON.parse(response.content);
    } catch (error) {
        console.error("AI error:", error);
        return null;
    }
};