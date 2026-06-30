import { getOpenAIClient } from "../ai/openai.js";

export const testOpenAI = async () => {
    try {
        const client = getOpenAIClient();

        const response = await client.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: [
                {
                    role: "user",
                    content: "Reply with exactly: OpenAI Connected"
                }
            ]
        });

        console.log(response.choices[0].message.content);

    } catch (err) {
        console.error(err);
    }
};