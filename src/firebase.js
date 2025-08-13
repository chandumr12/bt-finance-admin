// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'; // ✅ import storage

const firebaseConfig = {
  apiKey: "AIzaSyBzbycQjAkARU5Ft4ae-7lYuau1BuLDdyo",
  authDomain: "bt-finance-41556.firebaseapp.com",
  projectId: "bt-finance-41556",
  storageBucket: "bt-finance-41556.firebasestorage.app",
  messagingSenderId: "209437203357",
  appId: "1:209437203357:web:e4f1b889c4bff7e6afad74"
};



const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app); // ✅ export storage