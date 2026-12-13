import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2KCohVolT73cCqKxYKUI8XHcBDDp-mJE",
  authDomain: "dealradar-d4469.firebaseapp.com",
  projectId: "dealradar-d4469",
  storageBucket: "dealradar-d4469.firebasestorage.app",
  messagingSenderId: "325445374425",
  appId: "1:325445374425:web:7d010bbfa33ff93c8689c8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);
export const db = getFirestore(app);