import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { isFirebaseConfigured } from '../services/firebase'

/** Open in local demo mode; sign-in required once Firebase is configured. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (!isFirebaseConfigured) return children
  if (loading) return <p className="p-8 text-muted">Checking your sign-in…</p>
  return user ? children : <Navigate to="/login" replace />
}
