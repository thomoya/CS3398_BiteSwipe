// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCVZt5HxfXTrgRxMZ0jYV5nCSEqCzHmxU0",
  authDomain: "food-tinder-cs.firebaseapp.com",
  projectId: "food-tinder-cs",
  storageBucket: "food-tinder-cs.firebasestorage.app",
  messagingSenderId: "572401902487",
  appId: "1:572401902487:web:665e51ea4df20416cbdad2",
  measurementId: "G-RFVXZQMEJH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app); // Initialize analytics but don't store reference

// Initialize Firebase services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;