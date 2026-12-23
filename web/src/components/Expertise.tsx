import { useEffect, useRef, useState } from 'react'
import { jobs } from '../content/experience'
import { groups, places, type Place } from '../content/skills'
import { ui } from '../content/ui'
import { useT } from '../i18n'
import { SkillGraph } from './SkillGraph'

const columns = Object.keys(places) as Place[]
const role = (p: Place) => jobs.find((j) => j.id === p)?.role ?? ui.studyRole
const used = (p: Place) => groups.reduce((n, g) => n + g.skills.filter(([, where]) => where.includes(p)).length, 0)

export function Expertise() {
  const { t } = useT()
  const [active, setActive] = useState('all')
  const [pinned, setPinned] = useState<Place | ''>('energy')
  const [hover, setHover] = useState('')
  const [tour, setTour] = useState(true)
  const graph = useRef<HTMLDivElement>(null)

  // Walks through the stations while in view, until the visitor takes over.
  useEffect(() => {
    if (!tour || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const next = () => setPinned((p) => columns[(columns.indexOf(p || 'energy') + 1) % columns.length])
    const seen = new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) timer = window.setInterval(next, 2800) }, { threshold: 0.4 })
    seen.observe(graph.current!)
    return () => { clearInterval(timer); seen.disconnect() }
  }, [tour])

  const pickPlace = (p: Place) => { setTour(false); setActive('all'); setPinned(p) }
  const pickGroup = (id: string) => { setTour(false); setPinned(''); setActive(id) }
  const point = (id: string) => { if (id) setTour(false); setHover(id) }
  const visible = groups.filter((g) => active === 'all' || g.id === active)
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="wrap border-t border-rule py-16 md:py-24">
      <h2 id="expertise-title" className="reveal font-display text-3xl leading-tight font-medium text-balance md:text-4xl">{t(ui.expertiseTitle)}</h2>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-labelledby="expertise-title">
        {[{ id: 'all', name: ui.all }, ...groups].map((g) => (
          <button key={g.id} type="button" aria-pressed={active === g.id} onClick={() => pickGroup(g.id)} className="min-h-10 cursor-pointer border border-rule px-3 text-sm hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-night">
            {t(g.name)}
          </button>
        ))}
      </div>

      <div className="hidden md:block">
        <p className="mt-4 max-w-prose text-sm text-muted">{t(ui.expertiseNote)}</p>
        <div ref={graph} className="mt-6 grid items-center gap-8 lg:grid-cols-[19rem_1fr]">
          <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {[...columns].reverse().map((p) => (
              <li key={p}>
                <button type="button" aria-pressed={pinned === p} onClick={() => pickPlace(p)} className="group w-full cursor-pointer border-l-2 border-rule py-3 pl-4 text-left transition-[border-color,padding] duration-500 hover:border-ink aria-pressed:border-cyan aria-pressed:pl-6">
                  <span className="flex justify-between font-display text-lg text-muted group-hover:text-ink group-aria-pressed:text-ink">{t(places[p])}<span className="font-mono text-sm group-aria-pressed:text-cyan">{used(p)}</span></span>
                  <span className="block text-sm text-muted">{t(role(p))}</span>
                </button>
              </li>
            ))}
          </ul>
          <SkillGraph group={active} focus={hover || pinned} onHover={point} onPick={pickPlace} />
        </div>
        <details>
          <summary className="cursor-pointer py-2 text-sm underline">{t(ui.table)}</summary>
          <table className="mt-4 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-muted">
                <th scope="col" className="py-2 text-left font-normal">{t(ui.skill)}</th>
                {columns.map((p) => <th key={p} scope="col" className="px-1 py-2 text-xs font-normal">{t(places[p])}</th>)}
              </tr>
            </thead>
            {visible.map((g) => (
              <tbody key={g.id}>
                <tr><th colSpan={columns.length + 1} scope="colgroup" className="pt-6 pb-1 text-left font-display text-base font-medium">{t(g.name)}</th></tr>
                {g.skills.map(([name, where]) => (
                  <tr key={name.en} className="border-b border-rule/60">
                    <th scope="row" className="py-1.5 pr-3 text-left font-normal">{t(name)}</th>
                    {columns.map((p) => (
                      <td key={p} className="text-center">
                        {where.includes(p) && <span className="relative inline-block size-2.5 rounded-full bg-cyan"><span className="sr-only">{t(ui.used)}</span></span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </details>
      </div>

      <div className="md:hidden">
        {visible.map((g) => (
          <div key={g.id} className="mt-8">
            <h3 className="font-display">{t(g.name)}</h3>
            <ul>
              {g.skills.map(([name, where]) => (
                <li key={name.en} className="flex justify-between gap-4 border-b border-rule/60 py-2 text-sm">
                  <span>{t(name)}</span>
                  <span className="text-right text-muted">{where.map((p) => t(places[p])).join(', ')}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
