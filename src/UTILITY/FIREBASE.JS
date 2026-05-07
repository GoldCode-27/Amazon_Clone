// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";
// authentication
import { getAuth } from "firebase/auth";

import "firebase/compat/auth";
import "firebase/compat/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAne1910Cuuh1fQCHfwlA-YsM0blJ-VxkU",
  authDomain: "clone-19357.firebaseapp.com",
  projectId: "clone-19357",
  storageBucket: "clone-19357.firebasestorage.app",
  messagingSenderId: "478813370961",
  appId: "1:478813370961:web:a0524b94528d62aad05670"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db=app.firestore();
export default app;