import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { isFirebaseConfigured } from '../services/firebase'

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const isSignup = mode === 'signup'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      await (isSignup ? signUp : signIn)(String(form.get('email')), String(form.get('password')))
      navigate('/dashboard')
    } catch {
      setError(isSignup
        ? 'Could not create the account. Check the email address and use at least 6 characters.'
        : 'Could not sign in. Check your email and password.')
    } finally {
      setBusy(false)
    }
  }

  const input = 'mt-1.5 w-full rounded-lg border border-line px-3.5 py-2.5 disabled:bg-mist'

  return (
    <div className="bg-mist px-5 py-14">
      <div className="panel mx-auto max-w-md">
        <h1 className="text-3xl font-bold">{isSignup ? 'Create your account' : 'Log in to BANK AI'}</h1>
        {!isFirebaseConfigured && (
          <div className="mt-5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-base">
            <p><strong>Sign-in needs Firebase setup.</strong> Accounts are off in local demo mode, and nothing you type here is sent or stored.</p>
            <Link to="/dashboard" className="btn btn-primary mt-3">Continue in demo mode</Link>
          </div>
        )}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit} key={mode}>
          <label className="block font-medium">Email
            <input className={input} type="email" name="email" autoComplete="email" required disabled={!isFirebaseConfigured} />
          </label>
          <label className="block font-medium">Password
            <input className={input} type="password" name="password" minLength={6} required disabled={!isFirebaseConfigured}
              autoComplete={isSignup ? 'new-password' : 'current-password'} />
          </label>
          {isSignup && (
            <label className="flex gap-2.5 text-base text-muted">
              <input type="checkbox" required disabled={!isFirebaseConfigured} className="mt-1 size-4" />
              I agree that my email address is stored to run my account in this prototype.
            </label>
          )}
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button className="btn btn-primary w-full" disabled={!isFirebaseConfigured || busy}>
            {isSignup ? 'Create account' : 'Log in'}
          </button>
        </form>
        <p className="mt-5 text-base text-muted">
          {isSignup ? 'Already have an account? ' : 'New here? '}
          <Link className="font-semibold text-teal underline" to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create an account'}</Link>
        </p>
      </div>
    </div>
  )
}
