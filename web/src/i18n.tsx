import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'
import type { L, Lang } from './content/types'

// Saved choice, shared with the CV page through the same key. Memory fallback if storage is blocked.
const listeners = new Set<() => void>()
let memory: Lang = 'en'
const read = (): Lang => {
  try { return localStorage.getItem('selectedLanguage') === 'de' ? 'de' : 'en' } catch { return memory }
}
const setLang = (next: Lang) => {
  memory = next
  try { localStorage.setItem('selectedLanguage', next) } catch { /* storage blocked */ }
  listeners.forEach((notify) => notify())
}
const subscribe = (notify: () => void) => { listeners.add(notify); return () => { listeners.delete(notify) } }

const Ctx = createContext<Lang>('en')

export function LangProvider({ children }: { children: ReactNode }) {
  // Server render and hydration are English; React then switches to the saved choice.
  const lang = useSyncExternalStore(subscribe, read, (): Lang => 'en')
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>
}

export function useT() {
  const lang = useContext(Ctx)
  return { lang, setLang, t: (s: L) => s[lang] }
}
