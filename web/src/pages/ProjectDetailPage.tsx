import type { ReactNode } from 'react'
import { ProjectFigure } from '../components/ProjectFigure'
import type { Project } from '../content/projects'
import type { L } from '../content/types'
import { ui } from '../content/ui'
import { useT } from '../i18n'

export function ProjectDetailPage({ project: p }: { project: Project }) {
  const { t } = useT()
  const list = (items: L[]) => <ul className="list-disc space-y-2 pl-5">{items.map((i) => <li key={i.en}>{t(i)}</li>)}</ul>
  // Sections without verified content are left out.
  const parts: { title: L; body: ReactNode }[] = [
    { title: ui.overview, body: <p>{t(p.overview)}</p> },
    { title: ui.problem, body: p.problem && <p>{t(p.problem)}</p> },
    { title: ui.approach, body: p.approach && list(p.approach) },
    { title: ui.result, body: p.result && <p>{t(p.result)}</p> },
    { title: ui.deliveries, body: p.deliveries?.map((d) => (
      <div key={d.title.en} className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-[12rem_1fr]">
        <h3 className="py-2 text-cyan">{t(d.title)}</h3>
        <ul>{d.items.map((i) => <li key={i.en} className="border-b border-rule/60 py-2">{t(i)}</li>)}</ul>
      </div>
    )) },
    { title: ui.technologies, body: p.technologies && <p className="font-mono text-sm">{p.technologies}</p> },
    { title: ui.architecture, body: p.architecture && <p>{t(p.architecture)}</p> },
    { title: ui.features, body: p.features && list(p.features) },
    { title: ui.lessons, body: p.lessons && list(p.lessons) },
  ]
  return (
    <article className="wrap max-w-3xl py-12">
      <a href="/projects" className="inline-block py-2 text-sm underline">{t(ui.allProjects)}</a>
      <h1 className="mt-4 font-display text-4xl font-semibold text-balance md:text-5xl">{t(p.name)}</h1>
      <p className="mt-3 text-violet">{t(p.kind)}{p.period && `, ${p.period}`}</p>
      {p.title && <p lang="en" className="mt-2 text-sm text-muted">{p.title}</p>}
      {p.figure && (
        <figure className="mt-8">
          <div className="h-64 bg-panel md:h-96"><ProjectFigure kind={p.figure} /></div>
          <figcaption className="mt-2 text-sm text-muted">{t(ui.figure)}</figcaption>
        </figure>
      )}
      {parts.filter((part) => part.body).map((part) => (
        <section key={part.title.en} className="mt-10 border-t border-rule pt-4">
          <h2 className="mb-3 font-display text-xl">{t(part.title)}</h2>
          {part.body}
        </section>
      ))}
      {p.images?.map((i) => <img key={i.src} src={i.src} alt={t(i.alt)} loading="lazy" className="mt-10" />)}
      <div className="mt-10 flex flex-wrap gap-4">
        {p.demo && <a href={p.demo} className="bg-ink px-5 py-3 font-medium text-night">{t(ui.demo)}</a>}
        {p.github && <a href={p.github} className="border border-rule px-5 py-3">GitHub</a>}
        {p.site && <a href={p.site} className="border border-rule px-5 py-3">{t(ui.site)}</a>}
      </div>
    </article>
  )
}
