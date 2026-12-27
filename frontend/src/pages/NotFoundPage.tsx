import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="shell py-20">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">The address may be mistyped.</p>
      <Link to="/" className="btn btn-primary mt-6">Go to home</Link>
    </div>
  )
}
