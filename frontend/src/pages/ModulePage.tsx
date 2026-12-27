import { Link, useParams } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { MODULES } from '../utils/modules'
import { NotFoundPage } from './NotFoundPage'

export function ModulePage() {
  const { slug } = useParams()
  const module = MODULES.find((m) => m.slug === slug && m.slug !== 'dashboard')
  if (!module) return <NotFoundPage />

  return (
    <article className="panel">
      <module.icon className="size-9 text-teal" aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{module.name}</h1>
      <div className="mt-3"><StatusBadge status={module.status} /></div>
      <p className="mt-4 max-w-2xl text-muted">{module.description} This module is not functional yet.</p>
      <h2 className="mt-7 text-xl font-bold">What is planned</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5">
        {module.planned.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <Link to="/dashboard" className="btn btn-secondary mt-8">Back to dashboard</Link>
    </article>
  )
}
