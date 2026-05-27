import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

async function handleSignUp(email, password) {
  try {
    // 1. יצירת משתמש ב-Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. יצירת מסמך ב-Firestore תחת collection בשם 'users'
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      createdAt: serverTimestamp()
    });

    console.log("User created successfully");
  } catch (error) {
    console.error("Error signing up:", error);
  }
}