import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAxENVPS96fgvHRuRklDqByn-23_KbSd60",
  authDomain: "study-planner-3aa30.firebaseapp.com",
  databaseURL: "https://study-planner-3aa30-default-rtdb.firebaseio.com",
  projectId: "study-planner-3aa30",
  storageBucket: "study-planner-3aa30.firebasestorage.app",
  messagingSenderId: "943128867094",
  appId: "1:943128867094:web:94bb91fe427ee0f010a037",
  measurementId: "G-QE54P28XDW"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

console.log("🔥 Firebase Connected:", app);