import { renderToString } from 'react-dom/server'
import { App, routes } from './app'
export { profile } from './content/profile'

export const pages = routes.map(({ path, title, description }) => ({ path, title, description }))
export const render = (path: string) => renderToString(<App path={path} />)
