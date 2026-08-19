import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDSqZcLNhvTbUZHfHUnpRVH2EFdhhaF05w",
  authDomain: "growthgrove-cb657.firebaseapp.com",
  projectId: "growthgrove-cb657",
  storageBucket: "growthgrove-cb657.firebasestorage.app",
  messagingSenderId: "129033141066",
  appId: "1:129033141066:web:3c780fc0ea74a380789fb3",
  measurementId: "G-E25YJS75TR",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);