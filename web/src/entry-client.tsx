import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/space-grotesk'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './app'
import './styles.css'

const root = document.getElementById('root')!
const path = location.pathname.replace(/(\.html|\/)$/, '').replace(/^\/index$/, '') || '/'
if (root.firstElementChild) hydrateRoot(root, <App path={path} />)
else createRoot(root).render(<App path={path} />)
