import { l } from './types'

export const education = [
  {
    school: 'Technische Universität Dresden',
    degree: l('M.Sc. Computational Modelling & Simulation', 'M.Sc. Berechnungsmodellierung & Simulation'),
    period: '2019 – 2022',
    topics: l('CFD, finite element methods, high performance computing, stochastic modelling, machine learning', 'CFD, Finite-Elemente-Methode, High Performance Computing, stochastische Modellierung, maschinelles Lernen'),
  },
  {
    school: 'Universitas Gadjah Mada',
    degree: l('M.Eng. Mechanical Engineering', 'M.Eng. Maschinenbau'),
    period: '2011 – 2013',
    topics: l('Fluid mechanics, two-phase flow, energy conversion', 'Fluidmechanik, Zweiphasenströmung, Energieumwandlung'),
  },
  {
    school: 'Universitas Gadjah Mada',
    degree: l('S.T. Nuclear Engineering, Department of Engineering Physics', 'S.T. Kerntechnik, Fachbereich Ingenieurphysik'),
    period: '2008 – 2012',
    topics: l('Nuclear engineering, thermal-hydraulics, simulation', 'Kerntechnik, Thermohydraulik, Simulation'),
  },
]

export const awards = [
  l('Graduated with honor', 'Abschluss mit Auszeichnung'),
  l('Fast-Track Scholarship Program', 'Fast-Track-Stipendium'),
  l('Djarum Scholarship, 2010/2011 (Beswan Djarum, 26th batch)', 'Djarum-Stipendium 2010/2011 (Beswan Djarum, 26. Jahrgang)'),
]

// Titles as listed on LinkedIn.
export const publications = [
  'Numerical Investigation of Passive Post Shutdown Cooling System under Severe Accident Condition in Innovative Molten Salt Reactor (IMSR)',
  'Analysis of Passive Post Shutdown Cooling System under Severe Accident Condition in Innovative Molten Salt Reactor (IMSR)',
  'Experimental Study of Slug/Plug Flow on Co-Current Downward Two Phase Flow in a Vertical Pipe',
  'Digital Image Processing Measurements of Liquid Film in Downward Vertical Air-Water Annular Two-phase Flow',
]
