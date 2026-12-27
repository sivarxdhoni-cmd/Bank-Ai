import { Link } from 'react-router-dom'
import { GlossaryCard } from '../components/GlossaryCard'
import { useAuth } from '../context/authContext'
import { MODULES, modulePath } from '../utils/modules'

function Placeholder({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-xl border-2 border-dashed border-line bg-white/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">{title}</h2>
        <span className="rounded-full bg-mist px-2.5 py-0.5 text-sm font-medium text-muted">Not built yet</span>
      </div>
      <p className="mt-3 text-muted">{text}</p>
    </section>
  )
}

export function DashboardPage() {
  const { user } = useAuth()
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Welcome to BANK AI</h1>
        <p className="mt-2 text-muted">Your starting point for understanding life insurance.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="panel">
          <h2 className="text-xl font-bold">Profile summary</h2>
          <dl className="mt-3 space-y-2">
            <div className="flex justify-between gap-4"><dt className="text-muted">Signed in as</dt><dd className="truncate font-medium">{user?.email ?? 'Guest'}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Language</dt><dd className="font-medium">English</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Saved profile</dt><dd className="font-medium">None</dd></div>
          </dl>
        </section>
        <section className="rounded-xl bg-navy p-5 text-white sm:p-6">
          <h2 className="text-xl font-bold !text-white">AI assistant</h2>
          <p className="mt-3 text-white/80">The assistant is not active yet. See what it is planned to do.</p>
          <Link to="/dashboard/modules/assistant" className="btn mt-4 bg-teal-bright text-navy-deep hover:bg-white">View assistant plan</Link>
        </section>
        <Placeholder title="Protection assessment" text="No assessment yet. The calculator will estimate your cover need and show every assumption." />
        <Placeholder title="Recent activity" text="Nothing to show. Activity tracking starts when saved profiles are added." />
      </div>

      <section>
        <h2 className="text-2xl font-bold">Insurance awareness</h2>
        <p className="mt-1 mb-4 text-muted">Start with five words found in most life insurance policies.</p>
        <GlossaryCard />
      </section>

      <section>
        <h2 className="text-2xl font-bold">Feature shortcuts</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {MODULES.filter((m) => m.slug !== 'dashboard').map((m) => (
            <li key={m.slug}>
              <Link to={modulePath(m)} className="panel flex h-full flex-col gap-3 !p-4 font-semibold text-navy hover:border-teal">
                <m.icon className="size-6 text-teal" aria-hidden="true" />{m.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
