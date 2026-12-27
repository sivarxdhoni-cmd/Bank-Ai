/**
 * Lazy Firebase initialisation. The SDK is only downloaded when configuration
 * exists, so local demo mode stays light and never contacts Firebase.
 */
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
}

export const isFirebaseConfigured = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId)

async function getFirebaseApp() {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured')
  const { getApps, getApp, initializeApp } = await import('firebase/app')
  return getApps().length ? getApp() : initializeApp(config)
}

export async function getFirebaseAuth() {
  const app = await getFirebaseApp()
  const sdk = await import('firebase/auth')
  return { auth: sdk.getAuth(app), sdk }
}

export async function getDb() {
  const app = await getFirebaseApp()
  const { getFirestore } = await import('firebase/firestore')
  return getFirestore(app)
}
