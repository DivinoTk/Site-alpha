// firebase-config.js
// Versão modular (importável nos HTMLs com type="module")
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8YoQuK6hkYUIlzw5oEwinKn76xQ3jFWg",
  authDomain: "banco-robson.firebaseapp.com",
  projectId: "banco-robson",
  storageBucket: "banco-robson.firebasestorage.app",
  messagingSenderId: "1037634877303",
  appId: "1:1037634877303:web:f3a3d12f93df7eebc25372"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
