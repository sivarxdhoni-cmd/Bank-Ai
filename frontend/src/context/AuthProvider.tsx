import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { getFirebaseAuth, isFirebaseConfigured } from '../services/firebase'
import { AuthContext, type AuthUser, type AuthValue } from './authContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    let unsubscribe: (() => void) | undefined
    let cancelled = false
    getFirebaseAuth()
      .then(({ auth, sdk }) => {
        if (cancelled) return
        unsubscribe = sdk.onAuthStateChanged(auth, (u) => {
          setUser(u ? { email: u.email } : null)
          setLoading(false)
        })
      })
      .catch(() => setLoading(false))
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [])

  const value = useMemo<AuthValue>(() => ({
    user,
    loading,
    signIn: async (email, password) => {
      const { auth, sdk } = await getFirebaseAuth()
      await sdk.signInWithEmailAndPassword(auth, email, password)
    },
    signUp: async (email, password) => {
      const { auth, sdk } = await getFirebaseAuth()
      await sdk.createUserWithEmailAndPassword(auth, email, password)
    },
    signOut: async () => {
      const { auth, sdk } = await getFirebaseAuth()
      await sdk.signOut(auth)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
