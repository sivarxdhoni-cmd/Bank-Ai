import { useState } from 'react'
import { GLOSSARY } from '../utils/glossary'

/** Static, hand-written explanations. No AI involved. */
export function GlossaryCard() {
  const [index, setIndex] = useState(0)
  const [hindi, setHindi] = useState(false)
  const item = GLOSSARY[index]

  return (
    <div className="panel text-ink shadow-xl shadow-navy-deep/10">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold text-navy">Policy words, made plain</p>
        <button type="button" className="min-h-10 rounded-lg border border-line px-3 text-sm font-semibold text-teal hover:bg-mist"
          onClick={() => setHindi(!hindi)} lang={hindi ? 'en' : 'hi'}>
          {hindi ? 'English' : 'हिन्दी'}
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a policy word">
        {GLOSSARY.map((g, i) => (
          <button key={g.term} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
            className="min-h-10 rounded-full border border-line px-3.5 text-sm font-medium aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">
            {g.term}
          </button>
        ))}
      </div>
      <div className="mt-5 min-h-40 border-t border-line pt-5" aria-live="polite" lang={hindi ? 'hi' : 'en'}>
        <p className="text-2xl font-bold text-navy">{hindi ? item.hindi : item.term}</p>
        <p className="mt-2 leading-relaxed text-muted">{hindi ? item.hi : item.en}</p>
      </div>
      <p className="mt-3 text-sm text-muted">General information. Your policy document has the exact terms.</p>
    </div>
  )
}
