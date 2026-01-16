// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjMOHiJCmug6dznL9zg-o9BnT0jlEbRmw",
  authDomain: "quizzing-app-f8498.firebaseapp.com",
  projectId: "quizzing-app-f8498",
  storageBucket: "quizzing-app-f8498.firebasestorage.app",
  messagingSenderId: "61749849972",
  appId: "1:61749849972:web:199fe2fd1f937761a24621"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
