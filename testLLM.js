// testLLM.js
import { evaluateResume } from "./llm.js";

const sampleResume = `
John Doe
Email: john@example.com
Skills: HTML, CSS, JavaScript
Experience: 1 year frontend developer
`;

const runTest = async () => {
  const feedback = await evaluateResume(sampleResume);
  console.log("AI Feedback:\n", feedback);
};

runTest();
