import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWAzz4NROmzEU4Gp3j6e2aYMj-7UEEoSo",
  authDomain: "portfolio-website-ec4c8.firebaseapp.com",
  projectId: "portfolio-website-ec4c8",
  storageBucket: "portfolio-website-ec4c8.firebasestorage.app",
  messagingSenderId: "678412210626",
  appId: "1:678412210626:web:31ac563cccfb283fb3065b",
  measurementId: "G-NE1Q5LWT0G"
};

export const db = getFirestore(initializeApp(firebaseConfig));
