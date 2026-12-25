import { l } from './types'

export const profile = {
  name: 'Barlian Gumay',
  domain: 'https://barliangumay.com',
  // Set VITE_CONTACT_EMAIL in web/.env.local or in the Cloudflare Pages settings.
  email: (import.meta.env.VITE_CONTACT_EMAIL ?? '') as string,
  linkedin: 'https://www.linkedin.com/in/barliangumay',
  github: 'https://github.com/barliangumay',
  dashboard: 'https://dashboard.barliangumay.com',
  location: l('Duisburg, Germany', 'Duisburg, Deutschland'),
  role: l('IT/OT Convergence Engineer, Siemens Energy', 'IT/OT Convergence Engineer, Siemens Energy'),
  headline: l('From Physical Engineering to Digital Intelligence.', 'Vom physischen Engineering zur digitalen Intelligenz.'),
  statement: l('Connecting Machines, Data & Intelligence.', 'Maschinen, Daten und Intelligenz verbinden.'),
  intro: l(
    'I work where industrial engineering meets software, data and AI. My job is to help machines report what they are doing, so people can understand and improve them.',
    'Ich arbeite dort, wo Maschinenbau auf Software, Daten und KI trifft. Ich sorge dafür, dass Maschinen melden, was sie tun, damit Menschen sie verstehen und verbessern können.',
  ),
  about: [
    l(
      'I trained as a nuclear engineer. At Universitas Gadjah Mada I taught reactor thermal-hydraulics and ran radiation measurement labs, and as an intern at BATAN, Indonesia’s nuclear agency, I built a virtual reactivity meter.',
      'Ausgebildet bin ich als Kerntechniker. An der Universitas Gadjah Mada habe ich Thermohydraulik von Reaktoren unterrichtet und Labore zur Strahlungsmessung betreut. Im Praktikum bei BATAN, der indonesischen Atombehörde, entstand ein virtuelles Reaktivitätsmessgerät.',
    ),
    l(
      'Then I built turbines. At the Siemens factory in Cilegon I led the assembly of steam turbines of more than 100 MW and the combustion chamber of the SGT-2000E gas turbine. At Maxxtec I managed renewable energy projects and designed mechanical equipment. Five years of answering for cost, quality and delivery dates still shape how I run software projects. At TU Dresden I went back to the same machines from the other side and simulated how a steam turbine control valve becomes unstable.',
      'Danach habe ich Turbinen gebaut. Im Siemens-Werk Cilegon leitete ich die Montage von Dampfturbinen mit mehr als 100 MW und den Bau der Brennkammer der Gasturbine SGT-2000E. Bei Maxxtec leitete ich Projekte für erneuerbare Energien und konstruierte mechanische Geräte. Fünf Jahre Verantwortung für Kosten, Qualität und Termine prägen bis heute, wie ich Softwareprojekte führe. An der TU Dresden kehrte ich von der anderen Seite zu diesen Maschinen zurück und simulierte, wie das Stellventil einer Dampfturbine instabil wird.',
    ),
    l(
      'Since 2023 I have connected factories to software: at FLUX, at Bosch, and at GONSTERS, which I co-founded. Today I work on IT/OT convergence and industrial AI at Siemens Energy, giving machine data enough context for people and AI agents to use it.',
      'Seit 2023 verbinde ich Fabriken mit Software: bei FLUX, bei Bosch und bei GONSTERS, das ich mitgegründet habe. Heute arbeite ich bei Siemens Energy an IT/OT-Konvergenz und industrieller KI und gebe Maschinendaten den Kontext, den Menschen und KI-Agenten brauchen.',
    ),
  ],
  languages: [
    l('Indonesian (native)', 'Indonesisch (Muttersprache)'),
    l('English (full professional)', 'Englisch (verhandlungssicher)'),
    l('Malay (full professional)', 'Malaiisch (verhandlungssicher)'),
    l('German (limited working)', 'Deutsch (eingeschränkte Arbeitskenntnisse)'),
  ],
  interests: [l('Scuba diving', 'Tauchen'), l('Photography', 'Fotografie'), l('Videography', 'Videografie'), l('Traveling', 'Reisen'), l('Futsal'), l('Movies', 'Filme'), l('Music', 'Musik')],
}
