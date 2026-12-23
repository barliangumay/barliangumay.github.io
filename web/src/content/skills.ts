import { l, type L } from './types'

// "where" lists only what LinkedIn or the CV ties to a role or degree, or what Barlian confirmed.
export const places = { study: l('Studies', 'Studium'), siemens: l('Siemens'), maxxtec: l('Maxxtec'), flux: l('FLUX'), bosch: l('Bosch'), gonsters: l('GONSTERS'), energy: l('Siemens Energy') }
export type Place = keyof typeof places

export interface Group { id: string; name: L; skills: [name: L, where: Place[]][] }

export const groups: Group[] = [
  { id: 'projects', name: l('Project management & mechanical design', 'Projektmanagement & Konstruktion'), skills: [
    [l('Project management', 'Projektmanagement'), ['siemens', 'maxxtec']], [l('Scheduling', 'Terminplanung'), ['siemens', 'maxxtec']],
    [l('Budget & cost', 'Budget & Kosten'), ['siemens', 'maxxtec']], [l('Quality control', 'Qualitätskontrolle'), ['siemens', 'maxxtec']],
    [l('Customers & suppliers', 'Kunden & Lieferanten'), ['siemens', 'maxxtec']], [l('Team leadership', 'Teamleitung'), ['siemens', 'gonsters']],
    [l('Mechanical design', 'Konstruktion'), ['maxxtec']], [l('Process diagrams', 'Prozessdiagramme'), ['maxxtec']],
    [l('Plant specification', 'Anlagenspezifikation'), ['maxxtec']], [l('Hazard analysis', 'Gefährdungsanalyse'), ['maxxtec']],
  ] },
  { id: 'simulation', name: l('Engineering & simulation', 'Engineering & Simulation'), skills: [
    [l('CFD'), ['study']], [l('ANSYS CFX'), ['study']], [l('OpenFOAM'), ['study']], [l('FEM'), ['study']], [l('Thermal-hydraulics', 'Thermohydraulik'), ['study']],
    [l('Steam & gas turbines', 'Dampf- & Gasturbinen'), ['study', 'siemens']],
    [l('MATLAB'), ['study']], [l('ABAQUS'), ['study']], [l('SOLIDWORKS'), ['study']],
  ] },
  { id: 'connectivity', name: l('Industrial connectivity', 'Industrielle Konnektivität'), skills: [
    [l('OPC UA'), ['flux', 'bosch', 'gonsters', 'energy']], [l('MQTT'), ['flux', 'bosch', 'gonsters', 'energy']], [l('Modbus'), ['bosch', 'energy']],
    [l('Unified Namespace'), ['flux', 'gonsters', 'energy']], [l('PLC integration', 'SPS-Integration'), ['bosch']], [l('HighByte'), ['energy']],
  ] },
  { id: 'software', name: l('Software & data', 'Software & Daten'), skills: [
    [l('Python'), ['flux', 'bosch']], [l('JavaScript'), ['flux', 'bosch']], [l('React Native'), ['flux']], [l('Node.js'), ['flux']], [l('Node-RED'), ['flux', 'bosch']],
    [l('SQL'), ['flux', 'energy']], [l('InfluxDB'), ['flux', 'bosch']], [l('Grafana'), ['flux', 'energy']], [l('Containers', 'Container'), ['bosch', 'energy']], [l('AWS'), ['bosch', 'gonsters', 'energy']],
  ] },
  { id: 'applications', name: l('Industrial applications', 'Industrielle Anwendungen'), skills: [
    [l('Digital twin', 'Digitaler Zwilling'), ['flux', 'bosch', 'gonsters', 'energy']], [l('MES / BDE'), ['flux', 'energy']], [l('SAP'), ['siemens', 'energy']],
    [l('KPIs & dashboards', 'KPIs & Dashboards'), ['flux', 'energy']], [l('Predictive maintenance'), ['gonsters', 'energy']],
  ] },
  { id: 'ai', name: l('AI & machine learning', 'KI & maschinelles Lernen'), skills: [
    [l('Machine learning', 'Maschinelles Lernen'), ['study', 'flux', 'energy']], [l('Anomaly detection', 'Anomalieerkennung'), ['energy']], [l('Knowledge graphs', 'Wissensgraphen'), ['energy']],
    [l('Agentic AI', 'Agentenbasierte KI'), ['gonsters', 'energy']], [l('RAG'), ['gonsters']], [l('MCP'), ['gonsters', 'energy']], [l('scikit-learn'), ['flux']],
  ] },
]
