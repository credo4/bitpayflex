// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDXezPPdvi1pSg4sNvBj2p3zQwgA2aje_M",
  authDomain: "bitpayflex.firebaseapp.com",
  projectId: "bitpayflex",
  storageBucket: "bitpayflex.firebasestorage.app",
  messagingSenderId: "84130107454",
  appId: "1:84130107454:web:2e233d5c3f0ad2b23c016f",
  measurementId: "G-1DG9KC0PN6",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, db, auth, googleProvider };
