import { Link } from 'react-router-dom'
import { GlossaryCard } from '../components/GlossaryCard'
import { StatusBadge } from '../components/StatusBadge'
import { MODULES, modulePath } from '../utils/modules'

const PROBLEMS = [
  ['Low awareness', 'Many people have never had life insurance explained to them clearly.'],
  ['Dense policy wording', 'Terms, conditions and exclusions are hard to read without help.'],
  ['Unclear protection needs', 'It is difficult to judge how much cover a family actually requires.'],
  ['Hard comparisons', 'Products differ in ways that are not obvious side by side.'],
  ['Confusing claims', 'Families may not know the steps or documents at a stressful time.'],
  ['Language barriers', 'Guidance in regional languages can be difficult to find.'],
  ['Fraud and mis-selling', 'Misleading information and fake calls put people’s money at risk.'],
]

const STEPS = [
  ['Connect', 'Start with your questions and choose how you want to learn.'],
  ['Understand', 'Learn the words and ideas behind life insurance.'],
  ['Analyze', 'Look at your family’s needs and the policies you hold.'],
  ['Protect', 'Decide on next steps with clearer information.'],
]

const IMPACT = [
  'Better insurance awareness',
  'Accessible insurance guidance',
  'Improved financial literacy',
  'Transparent policy understanding',
  'More informed protection decisions',
]

export function LandingPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="shell grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div>
            <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight !text-white sm:text-6xl lg:text-7xl">
              Your Future Deserves Smarter Protection.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-white/80">
              Understand insurance, discover your protection needs and make informed financial decisions with AI-powered guidance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/dashboard" className="btn bg-teal-bright text-navy-deep hover:bg-white">Explore BANK AI</Link>
              <Link to="/#features" className="btn border border-white/40 hover:bg-white/10">Discover Features</Link>
            </div>
            <p className="mt-5 text-sm text-white/70">Early prototype: AI features are planned and not yet active.</p>
          </div>
          <GlossaryCard />
        </div>
      </section>

      <section id="problem" className="shell grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Life insurance is often harder than it should be</h2>
          <p className="mt-4 text-muted">These are the gaps BANK AI sets out to address.</p>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {PROBLEMS.map(([title, text]) => (
            <div key={title} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="font-bold text-navy">{title}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="features" className="bg-mist py-16 lg:py-24">
        <div className="shell">
          <h2 className="text-4xl font-bold tracking-tight">Nine modules, one platform</h2>
          <p className="mt-4 max-w-2xl text-muted">The dashboard has an early layout. The other modules are planned for later phases.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m) => (
              <li key={m.slug}>
                <Link to={modulePath(m)} className="panel flex h-full flex-col items-start transition-colors hover:border-teal">
                  <m.icon className="size-7 text-teal" aria-hidden="true" />
                  <h3 className="mt-4 text-xl leading-snug font-bold">{m.name}</h3>
                  <p className="mt-2 mb-4 flex-1 text-muted">{m.description}</p>
                  <StatusBadge status={m.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="shell py-16 lg:py-24">
        <h2 className="text-4xl font-bold tracking-tight">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-4 border-teal pt-4">
              <h3 className="text-2xl font-bold">{i + 1}. {title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="impact" className="bg-navy-deep py-16 text-white lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold tracking-tight !text-white">The impact we are aiming for</h2>
            <p className="mt-4 max-w-md text-white/75">These are goals for the platform, not measured results.</p>
          </div>
          <ul className="divide-y divide-white/20 text-2xl font-semibold">
            {IMPACT.map((item) => <li key={item} className="py-3.5">{item}</li>)}
          </ul>
        </div>
      </section>

      <section id="about" className="shell py-16 lg:py-24">
        <h2 className="text-4xl font-bold tracking-tight">About BANK AI</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          BANK AI is a life insurance intelligence and financial protection prototype for Indian citizens. Despite the name,
          it is not a banking app. It is being built for the SBI Life IdeationX 3.0 challenge to make insurance more
          understandable, accessible, transparent and personal.
        </p>
        <Link to="/dashboard" className="btn btn-primary mt-7">Explore BANK AI</Link>
      </section>
    </>
  )
}
