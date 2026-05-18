import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAubJ_x-6enGkjnFYdkPwT8AfOXpxW5suA",
    authDomain: "assignment-10-d1e01.firebaseapp.com",
    projectId: "assignment-10-d1e01",
    storageBucket: "assignment-10-d1e01.firebasestorage.app",
    messagingSenderId: "819872720439",
    appId: "1:819872720439:web:e6a3b025eb3570959581b2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;