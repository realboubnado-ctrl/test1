import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// For MVP, using placeholder config
// Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDemoKey-Replace-With-Real-Key",
  authDomain: "jameia-app.firebaseapp.com",
  projectId: "jameia-app",
  storageBucket: "jameia-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
