// firebaseConfig.js
import admin from "firebase-admin";
import fs from "fs";




// ✅ Load your Firebase key file manually (avoids "assert" issue)
const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);




admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});




export const db = admin.firestore();