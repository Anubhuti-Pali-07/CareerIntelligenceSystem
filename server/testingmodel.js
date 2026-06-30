import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
});

async function run() {
    const models = await client.models.list();
    console.log("MODELS:", models);
}

run();
