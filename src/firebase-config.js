// src/firebase-config.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCTPvDcCDUQF3zPVDofIjxrU6sKnACeojI",
  authDomain: "sdc-project-40a46.firebaseapp.com",
  projectId: "sdc-project-40a46",
  storageBucket: "sdc-project-40a46.firebasestorage.app",
  messagingSenderId: "1094994813532",
  appId: "1:1094994813532:web:515f0b0fa96c8b66d73c99",
  measurementId: "G-FG203PCFFC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { db, storage, auth };
export default app;