// Passes /dashboard through to the existing server. DASHBOARD_ORIGIN must be a different hostname
// than this site, otherwise the request loops.
export function onRequest({ request, env }) {
  if (!env.DASHBOARD_ORIGIN) return new Response('Dashboard origin is not configured.', { status: 503 })
  const { pathname, search } = new URL(request.url)
  return fetch(new Request(new URL(pathname + search, env.DASHBOARD_ORIGIN), request), { redirect: 'manual' })
}
