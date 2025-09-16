
import { initializeApp, getApps } from "firebase/app";

const firebaseConfig = {
  projectId: "studio-6119501874-3145a",
  appId: "1:700995846716:web:2eab30361350437dd5f939",
  storageBucket: "studio-6119501874-3145a.firebasestorage.app",
  apiKey: "AIzaSyAfhkQfDlUgFnkQy23a_URLDd0B-S_XgNE",
  authDomain: "studio-6119501874-3145a.firebaseapp.com",
  messagingSenderId: "700995846716",
};

// Initialize Firebase
let firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export { firebaseApp };
