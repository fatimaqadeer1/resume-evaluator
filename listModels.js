// listModels.js
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

async function listModels() {
  try {
    const response = await axios.get(
      "https://generativelanguage.googleapis.com/v1/models",
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    console.log("✅ Available Gemini Models:\n");
    response.data.models.forEach((model) => {
      console.log("• " + model.name);
    });
  } catch (error) {
    console.error(
      "❌ Error listing models:",
      error.response?.data || error.message
    );
  }
}

listModels();
