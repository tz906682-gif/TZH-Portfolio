import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase Console > Project settings > // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWAzz4NROmzEU4Gp3j6e2aYMj-7UEEoSo",
  authDomain: "portfolio-website-ec4c8.firebaseapp.com",
  projectId: "portfolio-website-ec4c8",
  storageBucket: "portfolio-website-ec4c8.firebasestorage.app",
  messagingSenderId: "678412210626",
  appId: "1:678412210626:web:31ac563cccfb283fb3065b",
  measurementId: "G-NE1Q5LWT0G"
};
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID",
};

export const db = getFirestore(initializeApp(firebaseConfig));
