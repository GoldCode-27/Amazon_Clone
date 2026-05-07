import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIWZO3dD3U8x7i4Q6HYXM3_sePTGB4PbM",
  authDomain: "e-hani.firebaseapp.com",
  projectId: "e-hani",
  storageBucket: "e-hani.firebasestorage.app",
  messagingSenderId: "347988643552",
  appId: "1:347988643552:web:3fab8903f7d85ac80eca85",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
