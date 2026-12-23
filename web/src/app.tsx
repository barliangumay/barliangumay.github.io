import { StrictMode } from 'react'
import { Layout } from './components/Layout'
import { profile } from './content/profile'
import { projects } from './content/projects'
import { ui } from './content/ui'
import { LangProvider, useT } from './i18n'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'

export const routes = [
  { path: '/', title: `${profile.name} | Industrial IoT, Digital Twin and AI`, description: 'From nuclear engineering and steam turbines to industrial AI: Barlian Gumay, IT/OT Convergence Engineer at Siemens Energy.', Page: () => <HomePage /> },
  { path: '/projects', title: `Projects | ${profile.name}`, description: 'Selected work and experiments by Barlian Gumay in flow simulation, turbines and industrial data.', Page: () => <ProjectsPage /> },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, title: `${p.name.en} | ${profile.name}`, description: p.overview.en, Page: () => <ProjectDetailPage project={p} /> })),
]

function NotFound() {
  const { t } = useT()
  return <div className="wrap py-24"><h1 className="font-display text-3xl">{t(ui.notFound)}</h1><a href="/" className="mt-4 inline-block underline">{t(ui.home)}</a></div>
}

export function App({ path }: { path: string }) {
  const Page = routes.find((r) => r.path === path)?.Page ?? NotFound
  return (
    <StrictMode>
      <LangProvider>
        <Layout path={path}><Page /></Layout>
      </LangProvider>
    </StrictMode>
  )
}
