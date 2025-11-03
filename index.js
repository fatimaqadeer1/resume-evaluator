// index.js
import inquirer from "inquirer";
import { evaluateResume } from "./llm.js";
import dotenv from "dotenv";
dotenv.config();

async function startApp() {
  console.log("🧠 Welcome to the AI-Powered Resume Evaluator!\n");

  // Ask the user for resume text
  const { resumeText } = await inquirer.prompt([
    {
      type: "editor",
      name: "resumeText",
      message: "Please enter or paste your resume text:",
    },
  ]);

  console.log("\n⏳ Evaluating your resume...\n");

  // Call Gemini
  const feedback = await evaluateResume(resumeText);

  console.log("✅ AI Feedback:\n");
  console.log(feedback);
}

startApp();
