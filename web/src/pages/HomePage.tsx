import { Expertise } from '../components/Expertise'
import { Journey } from '../components/Journey'
import { Section } from '../components/Layout'
import { ProjectList, ProjectRows } from '../components/ProjectList'
import { Story } from '../components/Story'
import { awards, education, publications } from '../content/education'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { ui } from '../content/ui'
import { useT } from '../i18n'

export function HomePage() {
  const { t } = useT()
  return (
    <>
      <Story />

      <Section id="about" title={t(ui.aboutTitle)}>
        <div className="grid gap-8 md:grid-cols-[1fr_18rem] md:gap-14">
          <div className="max-w-prose space-y-4">{profile.about.map((p) => <p key={p.en}>{t(p)}</p>)}</div>
          <div className="portrait w-full max-w-72 justify-self-center self-start"><img src="/assets/portrait.jpg" alt={t(ui.portrait)} width="944" height="944" loading="lazy" className="aspect-[4/5] w-full object-cover" /></div>
        </div>
      </Section>

      <Journey />

      <Section id="education" title={t(ui.educationTitle)}>
        <ul>
          {education.map((e) => (
            <li key={e.degree.en} className="grid gap-x-6 border-b border-rule py-6 first:pt-0 sm:grid-cols-[8rem_1fr]">
              <p className="font-mono text-sm text-muted">{e.period}</p>
              <div>
                <h3 className="font-display text-xl">{t(e.degree)}</h3>
                <p>{e.school}</p>
                <p className="mt-2 max-w-prose text-sm text-muted">{t(e.topics)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-10 md:grid-cols-[3fr_2fr]">
          <div>
            <h3 className="font-display text-xl">{t(ui.publications)}</h3>
            <ul lang="en" className="mt-3 space-y-3 text-sm text-muted">{publications.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-display text-xl">{t(ui.awards)}</h3>
            <ul className="mt-3 space-y-3 text-sm text-muted">{awards.map((a) => <li key={a.en}>{t(a)}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Expertise />

      <section id="work" aria-labelledby="work-title" className="wrap border-t border-rule py-16 md:py-24">
        <h2 id="work-title" className="reveal mb-10 font-display text-3xl leading-tight font-medium text-balance md:text-4xl">{t(ui.projectsTitle)}</h2>
        <ProjectList items={projects.filter((p) => p.featured)} />
        <div className="border-t border-rule pt-10">
          <h3 className="font-display text-2xl">{t(ui.moreProjects)}</h3>
          <ProjectRows items={projects.filter((p) => !p.featured)} />
        </div>
        <p className="mt-6 text-sm text-muted">{t(ui.figure)}.</p>
      </section>

      <Section id="outside" title={t(ui.outside)}>
        <p className="max-w-prose text-lg">{t(ui.outsideText)}</p>
        <p className="mt-6 font-display text-2xl leading-relaxed text-muted">{profile.interests.map((i) => t(i)).join(', ')}</p>
        <h3 className="mt-8 text-sm text-muted">{t(ui.spoken)}</h3>
        <p>{profile.languages.map((i) => t(i)).join(', ')}</p>
      </Section>

      <Section id="contact" title={t(ui.connect)}>
        <p>{t(profile.email ? ui.connectText : ui.connectAlt)}</p>
        {profile.email && <a href={`mailto:${profile.email}`} className="mt-3 inline-block font-display text-2xl break-all underline hover:text-cyan md:text-4xl">{profile.email}</a>}
        <ul className="mt-8 flex flex-wrap gap-3">
          {[['LinkedIn', profile.linkedin], ['GitHub', profile.github], ['Side project', profile.dashboard], [t(ui.cv), '/cv']].map(([label, url]) => (
            <li key={url}><a href={url} className="inline-block border border-rule px-5 py-3 hover:border-ink">{label}</a></li>
          ))}
        </ul>
        <p className="mt-6 text-muted">{t(ui.location)}: {t(profile.location)}</p>
      </Section>
    </>
  )
}
