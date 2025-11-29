import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Missing EXPO_PUBLIC_GEMINI_API_KEY in .env");
}

const genAI = new GoogleGenerativeAI(API_KEY || "");

export const analyzeImage = async (base64Image: string, targetItem: string) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `I am playing a scavenger hunt game. I need to find a "${targetItem}". 
    Look at this image and tell me if I found it. 
    Return a JSON object with:
    - match: boolean (true if found)
    - confidence: number (0-1)
    - comment: string (short, fun commentary about what you see vs what I need)
    
    Do not use markdown code blocks. Just raw JSON.`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: base64Image,
                    mimeType: "image/jpeg",
                },
            },
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown blocks if the model ignores instruction
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Error analyzing image:", error);
        throw error;
    }
};
