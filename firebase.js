// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcBQgK6AxcyQW6J0nTcCSe4QTNjHXlLvw",
  authDomain: "team-workspace-ea273.firebaseapp.com",
  projectId: "team-workspace-ea273",
  storageBucket: "team-workspace-ea273.firebasestorage.app",
  messagingSenderId: "144756186576",
  appId: "1:144756186576:web:ba8c977b8a456deaa52dd5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);



// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
