import { groups, places, type Place } from '../content/skills'
import { useT } from '../i18n'

const round = (n: number) => Math.round(n * 10) / 10 // same text on server and client
const polar = (r: number, a: number) => [round(r * Math.cos(a)), round(r * Math.sin(a))]
const hubs = (Object.keys(places) as Place[]).map((id, i, all) => ({ id, at: polar(105, (i / all.length) * 2 * Math.PI - Math.PI / 2) }))
const total = groups.reduce((n, g) => n + g.skills.length + 1, 0)
const skills = groups.flatMap((g, gi) => {
  const start = groups.slice(0, gi).reduce((n, x) => n + x.skills.length + 1, 0)
  return g.skills.map(([name, where], i) => ({ name, where, group: g.id, a: ((start + i) / total) * 2 * Math.PI - Math.PI / 2 }))
})

// Decorative twin of the skills table: the same facts as a graph.
export function SkillGraph({ group, focus, onHover, onPick }: { group: string; focus: string; onHover: (id: string) => void; onPick: (id: Place) => void }) {
  const { t } = useT()
  const shown = (s: (typeof skills)[number], place?: Place) =>
    (group === 'all' || s.group === group) && (!focus || focus === s.name.en || (place ? focus === place : s.where.includes(focus as Place)))
  return (
    <svg viewBox="-470 -410 940 820" aria-hidden="true" className="graph w-full" onPointerLeave={() => onHover('')}>
      {skills.flatMap((s) => s.where.map((place) => {
        const [x, y] = polar(268, s.a), [cx, cy] = polar(150, s.a), hub = hubs.find((h) => h.id === place)!.at
        const on = shown(s, place)
        return (
          <g key={s.name.en + place} className={on ? (focus ? 'edge hot' : 'edge') : 'edge off'}>
            <path d={`M${hub}Q${cx} ${cy} ${x} ${y}`} pathLength={1} />
            {focus && on && <path className="pulse" d={`M${hub}Q${cx} ${cy} ${x} ${y}`} pathLength={1} />}
          </g>
        )
      }))}
      {skills.map((s) => {
        const [x, y] = polar(272, s.a), left = Math.cos(s.a) < -0.001, deg = round((s.a * 180) / Math.PI)
        return (
          <g key={s.name.en} onPointerEnter={() => onHover(s.name.en)} className={shown(s) ? 'skill' : 'skill off'}>
            <circle cx={x} cy={y} r="4" />
            <text transform={`rotate(${left ? deg + 180 : deg}) translate(${left ? -284 : 284} 0)`} textAnchor={left ? 'end' : 'start'} dominantBaseline="central">{t(s.name)}</text>
          </g>
        )
      })}
      {hubs.map(({ id, at: [x, y] }) => (
        <g key={id} onPointerEnter={() => onHover(id)} onPointerDown={() => onPick(id)} className={`hub ${focus === id ? 'hot' : ''}`}>
          <circle cx={x} cy={y} r={7 + skills.filter((s) => s.where.includes(id)).length * 0.5} />
          <text x={x} y={y + (y < 0 ? -26 : 28)} textAnchor="middle" dominantBaseline="central">{t(places[id])}</text>
        </g>
      ))}
    </svg>
  )
}
