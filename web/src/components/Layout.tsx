import type { ReactNode } from 'react'
import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { useT } from '../i18n'

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const { t, lang, setLang } = useT()
  const links = [['/#about', ui.about], ['/#journey', ui.journey], ['/#system', ui.system], ['/projects', ui.work], ['/#contact', ui.contact]] as const
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-ink focus:p-3 focus:text-night">{t(ui.skip)}</a>
      <div aria-hidden="true" className="progress" />
      <header className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
        <a href="/" className="mr-auto py-2 font-display text-lg font-semibold">{profile.name}</a>
        <nav aria-label={t(ui.nav)} className="order-last flex w-full flex-wrap gap-x-5 text-sm text-muted md:order-none md:w-auto">
          {links.map(([href, label]) => (
            <a key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined} className="py-2 hover:text-ink aria-[current]:text-ink aria-[current]:underline">{t(label)}</a>
          ))}
        </nav>
        <div className="flex font-mono text-sm" role="group" aria-label="Language">
          {(['en', 'de'] as const).map((code) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)} className="min-h-10 min-w-10 cursor-pointer border border-rule px-2 aria-pressed:bg-ink aria-pressed:text-night">
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </header>
      <main id="main" className="min-h-screen">{children}</main>
      <footer className="wrap flex flex-wrap gap-6 border-t border-rule py-8 text-sm text-muted">
        <span>© {profile.name}</span>
        <a href="/cv" className="underline">{t(ui.cv)}</a>
      </footer>
    </>
  )
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap grid gap-8 border-t border-rule py-16 md:py-24 lg:grid-cols-12">
      <h2 id={`${id}-title`} className="reveal min-w-0 wrap-break-word hyphens-auto font-display text-3xl leading-tight font-medium text-balance md:text-4xl lg:col-span-4">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  )
}
