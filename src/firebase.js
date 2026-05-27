// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <-- כאן הוספנו את הייבוא החסר

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADVhr4uYZIAUvIHDzTlfOBO9xDgKcwgFY",
  authDomain: "tochen-one-1.firebaseapp.com",
  projectId: "tochen-one-1",
  storageBucket: "tochen-one-1.firebasestorage.app",
  messagingSenderId: "197262309341",
  appId: "1:197262309341:web:e908924b496d46837fa834",
  measurementId: "G-8RCN4ENGH3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

const analytics = getAnalytics(app);