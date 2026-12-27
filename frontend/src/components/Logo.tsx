import { Link } from 'react-router-dom'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="BANK AI home">
      <img src="/favicon.svg" alt="" width="36" height="36" />
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>BANK AI</span>
    </Link>
  )
}
