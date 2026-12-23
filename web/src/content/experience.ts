import { l, type L } from './types'

export interface Job {
  id: string
  from: number
  company: string
  role: L
  period: L
  location?: L
  summary: L
  duties: L[]
  tech: L
}

// Source: LinkedIn profile export, December 2026. Where it differs from the older CV, LinkedIn wins.
export const jobs: Job[] = [
  {
    id: 'energy',
    from: 2026,
    company: 'Siemens Energy',
    role: l('IT/OT Convergence Engineer, Industrial AI & Digitalization', 'IT/OT Convergence Engineer, Industrielle KI & Digitalisierung'),
    period: l('April 2026 – present', 'April 2026 – heute'),
    location: l('Duisburg, Germany', 'Duisburg, Deutschland'),
    summary: l('Shop-floor data with context, in the Operation Intelligence & Optimization team.', 'Shopfloor-Daten mit Kontext, im Team Operation Intelligence & Optimization.'),
    duties: [
      l('Connect shop-floor equipment, control systems and enterprise platforms.', 'Verbindung von Anlagen, Steuerungssystemen und Unternehmensplattformen.'),
      l('Design Unified Namespace architectures over OPC UA, MQTT and Modbus.', 'Entwurf von Unified-Namespace-Architekturen mit OPC UA, MQTT und Modbus.'),
      l('Develop a Co-Intelligent Manufacturing Workspace that brings together agentic AI, digital twins, 3D assets, machine data, alarms and operator workflows.', 'Entwicklung eines Co-Intelligent Manufacturing Workspace, der agentenbasierte KI, digitale Zwillinge, 3D-Assets, Maschinendaten, Alarme und Bedienerabläufe zusammenführt.'),
      l('Model assets, ontologies and knowledge graphs.', 'Modellierung von Assets, Ontologien und Wissensgraphen.'),
      l('Build AI use cases for predictive maintenance, anomaly detection, downtime classification and alarm categorization.', 'KI-Anwendungen für Predictive Maintenance, Anomalieerkennung, Stillstandsklassifizierung und Alarmkategorisierung.'),
      l('Integrate MES, BDE/MDE and SAP.', 'Integration von MES, BDE/MDE und SAP.'),
      l('Develop AI agents and MCP integrations for manufacturing data.', 'Entwicklung von KI-Agenten und MCP-Integrationen für Fertigungsdaten.'),
    ],
    tech: l('UNS, OPC UA, MQTT, Modbus, HighByte Intelligence Hub, AWS IoT SiteWise, Grafana, SQL, containers, MCP'),
  },
  {
    id: 'gonsters',
    from: 2025,
    company: 'GONSTERS',
    role: l('Co-founder', 'Mitgründer'),
    period: l('May 2025 – present', 'Mai 2025 – heute'),
    location: l('Ludwigsburg, Germany', 'Ludwigsburg, Deutschland'),
    summary: l('Technology strategy and delivery for a co-intelligent digital twin in manufacturing.', 'Technologiestrategie und Umsetzung für einen co-intelligenten digitalen Zwilling in der Fertigung.'),
    duties: [
      l('Defined the product roadmap.', 'Definition der Produkt-Roadmap.'),
      l('Oversaw real-time simulation, monitoring and predictive analytics.', 'Verantwortung für Echtzeitsimulation, Monitoring und prädiktive Analytik.'),
      l('Connected machines over MQTT (Unified Namespace), OPC UA and industrial protocols.', 'Anbindung von Maschinen über MQTT (Unified Namespace), OPC UA und Industrieprotokolle.'),
      l('Built cloud-native microservice infrastructure and added agentic AI, RAG, MCP and predictive maintenance models.', 'Aufbau einer cloud-nativen Microservice-Infrastruktur sowie Integration von agentenbasierter KI, RAG, MCP und Predictive-Maintenance-Modellen.'),
      l('Looked after security, compliance and reliability.', 'Verantwortung für Sicherheit, Compliance und Zuverlässigkeit.'),
      l('Built partnerships, and hired and mentored the engineering team.', 'Aufbau von Partnerschaften sowie Recruiting und Mentoring des Entwicklungsteams.'),
    ],
    tech: l('MQTT (UNS), OPC UA, AWS, GCP, microservices, agentic AI, MCP, RAG'),
  },
  {
    id: 'bosch',
    from: 2025,
    company: 'Bosch Digital Twin Industries',
    role: l('IIoT Engineer for Digital Twin', 'IIoT-Ingenieur für Digital Twin'),
    period: l('February – May 2025', 'Februar – Mai 2025'),
    location: l('Ludwigsburg, Germany', 'Ludwigsburg, Deutschland'),
    summary: l('Data flow between machines and the cloud for digital twin applications.', 'Datenfluss zwischen Maschinen und Cloud für Digital-Twin-Anwendungen.'),
    duties: [
      l('Standardised sensor and PLC data with the measurement and controls team.', 'Standardisierung von Sensor- und SPS-Daten mit dem Mess- und Steuerungsteam.'),
      l('Designed remote management, including over-the-air updates.', 'Entwurf des Remote-Managements einschließlich OTA-Updates.'),
      l('Implemented OPC UA and Modbus communication.', 'Implementierung der Kommunikation über OPC UA und Modbus.'),
      l('Applied signal processing to sensor data.', 'Signalverarbeitung von Sensordaten.'),
      l('Developed the Ludwigsburg lab into an experience center for digital twin and IIoT.', 'Ausbau des Labors in Ludwigsburg zu einem Experience Center für Digital Twin und IIoT.'),
    ],
    tech: l('Modbus/TCP, OPC UA, MQTT, InfluxDB, PostgreSQL, AWS IoT Core, Docker, Kubernetes, Node-RED, JavaScript, Python'),
  },
  {
    id: 'flux',
    from: 2023,
    company: 'FLUX-GERÄTE',
    role: l('MES System Engineer, Digitalization in Manufacturing', 'MES-Systemingenieur, Digitalisierung in der Fertigung'),
    period: l('February 2023 – February 2025', 'Februar 2023 – Februar 2025'),
    location: l('Maulbronn, Germany', 'Maulbronn, Deutschland'),
    summary: l('Real-time production data, from the shop floor to the people making decisions.', 'Produktionsdaten in Echtzeit, vom Shopfloor bis zu den Entscheidern.'),
    duties: [
      l('Designed and built a production data acquisition (BDE) platform and dashboard.', 'Entwurf und Aufbau einer BDE-Plattform mit Dashboard.'),
      l('Connected ERP databases to analytics through a Unified Namespace.', 'Anbindung der ERP-Datenbanken an die Analytik über einen Unified Namespace.'),
      l('Analysed production data, defined KPIs and drove process improvements.', 'Analyse der Produktionsdaten, Definition von KPIs und Prozessverbesserungen.'),
      l('Led work on measuring and reducing energy use.', 'Leitung der Messung und Senkung des Energieverbrauchs.'),
      l('Built production planning with machine learning.', 'Produktionsplanung mit maschinellem Lernen.'),
      l('Put a digital twin to practical use in supply chain management.', 'Praktischer Einsatz eines digitalen Zwillings im Lieferkettenmanagement.'),
    ],
    tech: l('OPC UA, MQTT, InfluxDB, Grafana, Node-RED, JavaScript, SQL, Python, scikit-learn, Node.js, React Native, Expo, proALPHA, Qlik, Babtec'),
  },
  {
    id: 'dresden',
    from: 2020,
    company: 'Technische Universität Dresden',
    role: l('Research assistant, then master’s thesis', 'Studentische Hilfskraft, danach Masterarbeit'),
    period: l('November 2020 – April 2022', 'November 2020 – April 2022'),
    location: l('Dresden, Germany', 'Dresden, Deutschland'),
    summary: l('Flow simulation, from liquid chocolate to steam turbine valves.', 'Strömungssimulation, von flüssiger Schokolade bis zu Dampfturbinenventilen.'),
    duties: [
      l('Chair of Fluid Mechanics, until April 2021: simulated chocolate flow in OpenFOAM and integrated adaptive mesh refinement into a solver.', 'Professur für Strömungsmechanik, bis April 2021: Simulation von Schokoladenströmungen in OpenFOAM und Integration adaptiver Netzverfeinerung in einen Solver.'),
      l('Chair of Turbomachinery and Flight Propulsion, from October 2021: studied how geometry changes affect the stability of a steam turbine control valve.', 'Professur für Turbomaschinen und Flugantriebe, ab Oktober 2021: Einfluss von Geometrieänderungen auf die Stabilität eines Dampfturbinen-Stellventils.'),
    ],
    tech: l('OpenFOAM, ANSYS CFX, ICEM CFD'),
  },
  {
    id: 'maxxtec',
    from: 2018,
    company: 'PT Maxxtec Teknologi Indonesia',
    role: l('Technical Project Manager', 'Technischer Projektmanager'),
    period: l('April 2018 – September 2019', 'April 2018 – September 2019'),
    location: l('Greater Jakarta, Indonesia', 'Großraum Jakarta, Indonesien'),
    summary: l('Project management and mechanical design for renewable energy plants and more efficient industrial processes.', 'Projektmanagement und Konstruktion für Anlagen der erneuerbaren Energie und effizientere Industrieprozesse.'),
    duties: [
      l('Managed projects from technical concept to delivery, within quality, deadline and budget.', 'Projektleitung vom technischen Konzept bis zur Lieferung, innerhalb von Qualität, Termin und Budget.'),
      l('Designed mechanical equipment.', 'Konstruktion mechanischer Geräte.'),
      l('Checked technical concepts and contract terms from sales.', 'Prüfung technischer Konzepte und Vertragsbedingungen aus dem Vertrieb.'),
      l('Developed process diagrams, design and plant specifications.', 'Erstellung von Prozessdiagrammen, Design- und Anlagenspezifikationen.'),
      l('Prepared approval documents and hazard analyses.', 'Erstellung von Genehmigungsunterlagen und Gefährdungsanalysen.'),
      l('Advised customers, suppliers and manufacturers.', 'Beratung von Kunden, Lieferanten und Herstellern.'),
    ],
    tech: l('Project management, mechanical design, renewable energy', 'Projektmanagement, Konstruktion, erneuerbare Energien'),
  },
  {
    id: 'siemens',
    from: 2014,
    company: 'Siemens',
    role: l('From graduate engineer to Project Execution Lead', 'Vom Graduate Engineer zum Leiter der Projektdurchführung'),
    period: l('March 2014 – April 2018', 'März 2014 – April 2018'),
    location: l('Cilegon, Indonesia and Vadodara, India', 'Cilegon, Indonesien und Vadodara, Indien'),
    summary: l('Building gas and steam turbines, in the factory.', 'Bau von Gas- und Dampfturbinen, direkt im Werk.'),
    duties: [
      l('Project Execution Lead, 2017–2018: silo combustor of the SGT-2000E heavy-duty gas turbine.', 'Leiter Projektdurchführung, 2017–2018: Silobrennkammer der Gasturbine SGT-2000E.'),
      l('Project Leader, 2015–2018: low-pressure inner casing and assembly of utility steam turbines above 100 MW.', 'Projektleiter, 2015–2018: Niederdruck-Innengehäuse und Montage von Kraftwerks-Dampfturbinen über 100 MW.'),
      l('Executive Engineer in India, 2015: moved balance-of-plant processes into SAP and learned turbine design, from heat balance to rotordynamics.', 'Executive Engineer in Indien, 2015: Balance-of-Plant-Prozesse in SAP überführt und Turbinenauslegung gelernt, von der Wärmebilanz bis zur Rotordynamik.'),
      l('Project Engineer, 2014–2015: four 7 MW steam turbine sets for the Timika project.', 'Projektingenieur, 2014–2015: vier Dampfturbinensätze mit je 7 MW für das Projekt Timika.'),
      l('Engineering Graduate Program across Indonesia, Malaysia, Thailand, South Korea and Singapore.', 'Engineering Graduate Program in Indonesien, Malaysia, Thailand, Südkorea und Singapur.'),
    ],
    tech: l('SGT-2000E, SST-140, SST-300, SAP, quality management', 'SGT-2000E, SST-140, SST-300, SAP, Qualitätsmanagement'),
  },
  {
    id: 'nuclear',
    from: 2009,
    company: 'Universitas Gadjah Mada, BATAN',
    role: l('Assistant lecturer and lab assistant, nuclear intern', 'Lehr- und Laborassistent, Praktikant in der Kerntechnik'),
    period: l('January 2009 – June 2012', 'Januar 2009 – Juni 2012'),
    location: l('Yogyakarta and Serpong, Indonesia', 'Yogyakarta und Serpong, Indonesien'),
    summary: l('Reactors, radiation and the first sensors.', 'Reaktoren, Strahlung und die ersten Sensoren.'),
    duties: [
      l('Taught supplementary courses in nuclear fuel management (SRAC2k6) and reactor thermal-hydraulics with CFD.', 'Ergänzungskurse zu Brennstoffmanagement (SRAC2k6) und Reaktor-Thermohydraulik mit CFD.'),
      l('Supervised labs on radiation detection, sensors and nuclear electronics.', 'Betreuung von Laboren zu Strahlungsmessung, Sensorik und Nuklearelektronik.'),
      l('BATAN internship, January to February 2011: developed a virtual reactivity meter and tested reactor instrumentation.', 'Praktikum bei BATAN, Januar bis Februar 2011: Entwicklung eines virtuellen Reaktivitätsmessgeräts und Tests der Reaktorinstrumentierung.'),
    ],
    tech: l('SRAC2k6, CFD, radiation measurement, instrumentation', 'SRAC2k6, CFD, Strahlungsmessung, Instrumentierung'),
  },
]
