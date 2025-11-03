// server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
dotenv.config();




import { db } from "./firebaseConfig.js"; // your existing firebaseConfig.js
import { evaluateResume } from "./llm.js"; // your working LLM module




const app = express();
const PORT = process.env.PORT || 3000;




app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve frontend from /public




// Helper: save evaluation to Firestore
async function saveEvaluation({ resumeText, feedback, source = "web", meta = {} }) {
  const docRef = db.collection("evaluations").doc();
  const payload = {
    resumeText,
    feedback,
    createdAt: new Date(), // Firestore will coerce; alternatively use admin.firestore.Timestamp
    meta: { source, ...meta },
  };
  await docRef.set(payload);
  return { id: docRef.id, ...payload };
}




// POST /evaluate
app.post("/evaluate", async (req, res) => {
  try {
    const { resumeText, userEmail } = req.body;
    if (!resumeText || typeof resumeText !== "string") {
      return res.status(400).json({ error: "resumeText (string) is required" });
    }




    // 1) call LLM
    const feedback = await evaluateResume(resumeText);




    // 2) save to Firestore
    const saved = await saveEvaluation({
      resumeText,
      feedback,
      source: "web",
      meta: { userEmail: userEmail || null },
    });




    return res.json({ ok: true, id: saved.id, feedback });
  } catch (err) {
    console.error("Server /evaluate error:", err);
    return res.status(500).json({ error: "Server error generating feedback" });
  }
});




// GET /evaluations?limit=20
app.get("/evaluations", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const snapshot = await db
      .collection("evaluations")
      .orderBy("createdAt", "desc")
      .limit(limit)
      .get();




    const items = [];
    snapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });




    return res.json({ ok: true, items });
  } catch (err) {
    console.error("Server /evaluations error:", err);
    return res.status(500).json({ error: "Server error fetching evaluations" });
  }
});




app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


