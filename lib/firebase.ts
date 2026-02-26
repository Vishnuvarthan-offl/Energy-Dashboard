import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBvp6LqnQ-ALqyjhZNfumYQ3pBD_EbufQk",
  authDomain: "electric-power-monitor.firebaseapp.com",
  projectId: "electric-power-monitor",
  storageBucket: "electric-power-monitor.firebasestorage.app",
  messagingSenderId: "727739263943",
  appId: "1:727739263943:web:861b2204ffb67712c007e2",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);