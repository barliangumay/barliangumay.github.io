import { useEffect, useRef, useState } from 'react'
import { jobs } from '../content/experience'
import { profile } from '../content/profile'
import { stages } from '../content/stages'
import { ui } from '../content/ui'
import { useT } from '../i18n'

// Hero and stages share one pinned scene: scrolling turns the machine into signals, network, data, twin and AI.
export function Story() {
  const { t } = useT()
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const blocks = [...root.current!.querySelectorAll<HTMLElement>('[data-stage]')]
    const progress = () => {
      const middle = innerHeight / 2
      const centres = blocks.map((b) => { const r = b.getBoundingClientRect(); return r.top + r.height / 2 })
      const next = centres.findIndex((c) => c > middle)
      // Position between blocks: 0 is the hero, 1 the first stage and so on.
      const at = next === -1 ? blocks.length - 1 : next === 0 ? 0 : next - 1 + (middle - centres[next - 1]) / (centres[next] - centres[next - 1])
      return { stage: Math.max(0, at - 1), hero: Math.max(0, 1 - at), nearest: Math.round(at) - 1 }
    }
    const update = () => setActive(progress().nearest)
    update()
    addEventListener('scroll', update, { passive: true })
    let stop = () => {}, gone = false
    import('../lib/scene').then(({ startScene }) => { if (!gone) stop = startScene(canvas.current!, progress) })
    return () => { gone = true; stop(); removeEventListener('scroll', update) }
  }, [])

  return (
    <div ref={root} className="relative">
      <div className="sticky top-0 h-svh">
        <canvas ref={canvas} aria-hidden="true" className="h-full w-full" />
      </div>
      <nav aria-label={t(ui.stages)} className={`pointer-events-none sticky top-0 z-2 -mt-[100svh] hidden h-svh items-center justify-end pr-6 transition-opacity lg:flex ${active < 0 ? 'invisible opacity-0' : ''}`}>
        <ol className="pointer-events-auto">
          {stages.map((s, i) => (
            <li key={s.id}>
              <a href={`#stage-${s.id}`} aria-current={i === active ? 'step' : undefined} className="group flex items-center justify-end gap-3 py-2 text-sm text-muted hover:text-ink aria-[current]:text-ink">
                <span className="rounded-sm bg-night/85 px-1">{t(s.name)}</span>
                <span className="h-px w-5 bg-muted transition-[width,background-color] duration-500 group-aria-[current]:w-12 group-aria-[current]:bg-cyan" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="relative z-1 -mt-[100svh]">
        <div data-stage className="wrap flex min-h-[calc(100svh-5rem)] flex-col justify-center py-10">
          <div className="enter max-w-3xl">
            <h1>
              <span className="block text-lg text-muted">{profile.name}, {t(profile.role)}</span>
              <span className="mt-4 block font-display text-[clamp(2.4rem,6.4vw,5.25rem)] leading-[1] font-semibold tracking-tight text-balance">{t(profile.headline)}</span>
            </h1>
            <p className="mt-6 font-display text-xl text-cyan">{t(profile.statement)}</p>
            <p className="mt-3 max-w-xl text-muted">{t(profile.intro)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#work" className="bg-ink px-5 py-3 font-medium text-night hover:bg-cyan">{t(ui.explore)}</a>
              <a href="/cv" className="border border-rule bg-night/60 px-5 py-3 hover:border-ink">{t(ui.cv)}</a>
              <a href="#contact" className="px-1 py-3 underline">{t(ui.touch)}</a>
            </div>
          </div>
          <a href="#system" className="mt-12 flex items-center gap-3 self-start py-2 text-sm text-muted hover:text-ink">
            <span aria-hidden="true" className="scroll-cue" />{t(ui.scroll)}
          </a>
        </div>

        <section id="system" aria-labelledby="system-title">
          <h2 id="system-title" className="sr-only">{t(ui.systemTitle)}</h2>
          {stages.map((s, i) => {
            const job = jobs.find((j) => j.id === s.job)!
            return (
              <div key={s.id} id={`stage-${s.id}`} data-stage className="wrap flex min-h-svh items-end pb-[8svh] lg:items-center lg:pb-0">
                <div className={`stage max-w-lg bg-night/75 p-5 lg:bg-transparent lg:p-0 ${i === active ? 'on' : ''}`}>
                  <h3 className="font-display text-3xl font-semibold wrap-break-word hyphens-auto text-balance md:text-6xl">{t(s.name)}</h3>
                  <p className="mt-5 text-lg">{t(s.text)}</p>
                  <p className="mt-5 font-mono text-sm text-cyan">{s.tech}</p>
                  <p className="mt-2 text-sm text-muted">{t(ui.related)}: <a className="underline hover:text-ink" href={`#job-${job.id}`}>{job.company}</a></p>
                </div>
              </div>
            )
          })}
        </section>
      </div>
    </div>
  )
}
