// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD5wQivepI6XIURkemgU205uX0EX24MX5E",
  authDomain: "anora-ab84d.firebaseapp.com",
  projectId: "anora-ab84d",
  storageBucket: "anora-ab84d.firebasestorage.app",
  messagingSenderId: "467160393789",
  appId: "1:467160393789:web:c73bd80c65d4f355a6a254"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, createUserWithEmailAndPassword, db };