// llm.js
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export async function evaluateResume(resumeText) {
  const prompt = `
You are an expert career advisor.
Evaluate this resume and provide:
1. Grammar and clarity issues
2. Skill relevance and suggestions
3. Overall improvement tips

Resume:
${resumeText}
`;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent", // ✅ use your available model
      {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    const text =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No feedback generated.";
    return text;
  } catch (error) {
    console.error(
      "❌ Error calling Gemini API:",
      error.response?.data || error.message
    );
    return "Error generating feedback.";
  }
}
