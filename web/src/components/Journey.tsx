import { useEffect, useRef, useState } from 'react'
import { jobs } from '../content/experience'
import { ui } from '../content/ui'
import { useT } from '../i18n'

// Year of the job in view. Digits roll like a mechanical counter.
function Year({ value }: { value: number }) {
  return (
    <div aria-hidden="true" className="year sticky top-24 mt-10 hidden font-display text-[7.5rem] leading-none font-semibold text-cyan lg:flex">
      {[...String(value)].map((digit, i) => (
        <span key={i} className="block h-[1em] overflow-hidden">
          <span className="block transition-transform duration-700 ease-out" style={{ transform: `translateY(-${digit}em)` }}>
            {[...'0123456789'].map((n) => <span key={n} className="block h-[1em]">{n}</span>)}
          </span>
        </span>
      ))}
    </div>
  )
}

export function Journey() {
  const { t } = useT()
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(jobs[0].id)

  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id.slice(4))
    }, { rootMargin: '-40% 0px -59% 0px' })
    for (const item of list.current!.children) seen.observe(item)
    return () => seen.disconnect()
  }, [])

  return (
    <section id="journey" aria-labelledby="journey-title" className="wrap grid gap-8 border-t border-rule py-16 md:py-24 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 id="journey-title" className="reveal font-display text-3xl leading-tight font-medium text-balance md:text-4xl">{t(ui.journeyTitle)}</h2>
        <Year value={jobs.find((j) => j.id === active)!.from} />
      </div>
      <ol ref={list} className="timeline min-w-0 lg:col-span-8">
        {jobs.map((job) => (
          <li key={job.id} id={`job-${job.id}`} className={`job relative pb-14 pl-8 last:pb-0 ${job.id === active ? 'on' : ''}`}>
            <span aria-hidden="true" className="node absolute top-2 -left-[6px] z-1 size-[11px] border border-cyan bg-night" />
            <p className="font-mono text-sm text-muted">{t(job.period)}</p>
            <h3 className="mt-1 font-display text-2xl md:text-3xl">{job.company}</h3>
            <p>{t(job.role)}</p>
            {job.location && <p className="text-sm text-muted">{t(job.location)}</p>}
            <p className="mt-3 max-w-prose text-muted">{t(job.summary)}</p>
            <details className="mt-3">
              <summary className="cursor-pointer py-2 text-sm underline">{t(ui.details)}</summary>
              <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5">
                {job.duties.map((d) => <li key={d.en}>{t(d)}</li>)}
              </ul>
              <p className="mt-4 max-w-prose font-mono text-sm text-muted">{t(job.tech)}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  )
}
