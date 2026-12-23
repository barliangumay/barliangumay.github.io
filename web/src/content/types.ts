export type Lang = 'en' | 'de'
export type L = Record<Lang, string>
export const l = (en: string, de: string = en): L => ({ en, de })
