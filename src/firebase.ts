import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
const googleProvider = new GoogleAuthProvider();

const getEnv = (key: string) => {
  try {
    // This exact string will be replaced by Vite's define plugin during build
    if (key === 'VITE_FIREBASE_API_KEY') return process.env.VITE_FIREBASE_API_KEY;
    if (key === 'VITE_FIREBASE_AUTH_DOMAIN') return process.env.VITE_FIREBASE_AUTH_DOMAIN;
    if (key === 'VITE_FIREBASE_PROJECT_ID') return process.env.VITE_FIREBASE_PROJECT_ID;
    if (key === 'VITE_FIREBASE_APP_ID') return process.env.VITE_FIREBASE_APP_ID;
    if (key === 'VITE_FIRESTORE_DATABASE_ID') return process.env.VITE_FIRESTORE_DATABASE_ID;
  } catch (e) {
    // Fallback if process is not defined
  }
  return undefined;
};

try {
  // Use environment variables if available (Vercel/Production), fallback to JSON
  const config = {
    apiKey: getEnv('VITE_FIREBASE_API_KEY') || firebaseConfig.apiKey,
    authDomain: getEnv('VITE_FIREBASE_AUTH_DOMAIN') || firebaseConfig.authDomain,
    projectId: getEnv('VITE_FIREBASE_PROJECT_ID') || firebaseConfig.projectId,
    appId: getEnv('VITE_FIREBASE_APP_ID') || firebaseConfig.appId,
  };

  app = initializeApp(config);
  auth = getAuth(app);
  
  const databaseId = getEnv('VITE_FIRESTORE_DATABASE_ID') || firebaseConfig.firestoreDatabaseId;
  db = getFirestore(app, databaseId);
} catch (error) {
  console.error("Firebase initialization failed:", error);
  // Provide dummy instances to prevent top-level crashes
  // The ErrorBoundary will catch actual usage failures
  throw error; // Re-throw so ErrorBoundary catches it
}

export { auth, db, googleProvider };
