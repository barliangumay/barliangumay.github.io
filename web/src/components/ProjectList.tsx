import type { Project } from '../content/projects'
import { useT } from '../i18n'
import { ProjectFigure } from './ProjectFigure'

export function ProjectList({ items }: { items: Project[] }) {
  const { t } = useT()
  return (
    <ul>
      {items.map((p) => (
        <li key={p.slug} className="border-t border-rule">
          <a href={`/projects/${p.slug}`} className="group grid gap-6 py-10 md:grid-cols-2 md:items-center md:gap-12">
            {p.figure && <div className="h-56 overflow-hidden bg-panel transition-[clip-path] duration-500 [clip-path:inset(0)] group-hover:[clip-path:inset(0.75rem)] md:h-72"><ProjectFigure kind={p.figure} /></div>}
            <div>
              <p className="font-mono text-sm text-muted">{p.period}</p>
              <h3 className="mt-2 font-display text-3xl text-balance decoration-cyan decoration-2 underline-offset-8 group-hover:underline md:text-4xl">{t(p.name)}</h3>
              <p className="mt-3 text-sm text-violet">{t(p.kind)}</p>
              <p className="mt-3 max-w-prose text-muted">{t(p.overview)}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function ProjectRows({ items }: { items: Project[] }) {
  const { t } = useT()
  return (
    <ul className="mt-4">
      {items.map((p) => (
        <li key={p.slug} className="border-b border-rule">
          <a href={`/projects/${p.slug}`} className="group grid gap-x-6 gap-y-1 py-5 transition-[padding] duration-500 hover:pl-4 md:grid-cols-[8rem_1fr_1fr] md:items-baseline">
            <span className="font-mono text-sm text-muted">{p.period}</span>
            <span className="font-display text-xl decoration-cyan decoration-2 underline-offset-4 group-hover:underline">{t(p.name)}</span>
            <span className="text-sm text-muted">{t(p.kind)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
