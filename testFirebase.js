import { db } from "./firebaseConfig.js";

async function testConnection() {
  try {
    const docRef = db.collection("test").doc("connection");
    await docRef.set({ message: "Firebase connected successfully!" });
    console.log("✅ Firebase connection success!");
  } catch (error) {
    console.error("❌ Firebase error:", error);
  }
}

testConnection();
