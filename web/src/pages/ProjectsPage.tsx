import { ProjectList } from '../components/ProjectList'
import { projectGroups, projects } from '../content/projects'
import { ui } from '../content/ui'
import { useT } from '../i18n'

export function ProjectsPage() {
  const { t } = useT()
  return (
    <div className="wrap py-12">
      <h1 className="font-display text-4xl font-semibold text-balance md:text-5xl">{t(ui.projectsTitle)}</h1>
      {projectGroups.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="mt-14">
          <h2 id={g.id} className="mb-6 font-display text-2xl text-cyan">{t(g.name)}</h2>
          <ProjectList items={projects.filter((p) => p.group === g.id)} />
        </section>
      ))}
      <p className="border-t border-rule pt-4 text-sm text-muted">{t(ui.figure)}.</p>
    </div>
  )
}
