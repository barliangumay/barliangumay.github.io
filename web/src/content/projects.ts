import { l, type L } from './types'

export interface Project {
  slug: string
  figure?: 'valve' | 'pipe' | 'signals' | 'turbines' | 'steam' | 'burner' | 'loop' | 'reactor' | 'film' | 'grid' | 'gateway' | 'monitor' | 'learning' | 'knowledge' | 'line'
  group: 'digital' | 'plants' | 'research'
  period: string
  featured?: boolean // shown with its drawing on the home page
  title?: string // as listed on LinkedIn or gonsters.com
  published: boolean
  name: L
  kind: L
  overview: L
  problem?: L
  approach?: L[]
  result?: L
  technologies?: string
  architecture?: L
  features?: L[]
  lessons?: L[]
  deliveries?: { title: L; items: L[] }[]
  images?: { src: string; alt: L }[]
  github?: string
  demo?: string
  site?: string // product or case page on gonsters.com
}

const draft = (slug: string, name: string, category: L): Project => ({ slug, group: 'digital', period: '', published: false, name: l(name), kind: category, overview: l('') })

export const allProjects: Project[] = [
  {
    slug: 'heptgon',
    figure: 'gateway',
    published: true,
    group: 'digital',
    period: '2026',
    featured: true,
    title: 'Open-source edge gateway',
    name: l('Heptgon: one language for every machine', 'Heptgon: eine Sprache für jede Maschine'),
    kind: l('Product development at GONSTERS', 'Produktentwicklung bei GONSTERS'),
    overview: l('Heptgon runs on a small Linux computer next to the machines, reads their protocols and publishes the values as one Unified Namespace. It supplies the data for Pentagon, Hexagon and Octagon, and works with any other software that reads MQTT.', 'Heptgon läuft auf einem kleinen Linux-Rechner neben den Maschinen, liest ihre Protokolle und veröffentlicht die Werte als einen Unified Namespace. Es liefert die Daten für Pentagon, Hexagon und Octagon und arbeitet mit jeder anderen Software, die MQTT liest.'),
    problem: l('A newer machine offers OPC UA, an older PLC speaks Siemens S7 and an energy meter only knows Modbus. Without a gateway, every system that needs the data has to learn all of them.', 'Eine neuere Maschine bietet OPC UA, eine ältere SPS spricht Siemens S7 und ein Energiezähler kennt nur Modbus. Ohne Gateway muss jedes System, das die Daten braucht, alle Protokolle lernen.'),
    technologies: 'Rust, OPC UA, Siemens S7, Modbus TCP/RTU, MQTT, Sparkplug B, JSON, Linux',
    architecture: l('Connectors turn each source into one common format. The values are placed in a hierarchy based on ISA-95, wait in a queue on disk and go to an MQTT broker as JSON, Sparkplug B or both.', 'Konnektoren bringen jede Quelle in ein gemeinsames Format. Die Werte werden in eine Hierarchie nach ISA-95 eingeordnet, warten in einer Warteschlange auf der Festplatte und gehen als JSON, Sparkplug B oder beides an einen MQTT-Broker.'),
    features: [
      l('Reads only. It has no function to write to a PLC.', 'Liest nur. Es gibt keine Funktion, um in eine SPS zu schreiben.'),
      l('Keeps values during a network outage and sends them later with their original time.', 'Behält Werte bei einem Netzausfall und sendet sie später mit ihrem ursprünglichen Zeitstempel.'),
      l('Connector SDK for adding further protocols.', 'Connector-SDK für weitere Protokolle.'),
      l('Open source under the Apache 2.0 license. Version 1.0 has been tested against simulators, not yet against real PLCs.', 'Open Source unter der Apache-2.0-Lizenz. Version 1.0 wurde mit Simulatoren getestet, noch nicht mit echten SPSen.'),
    ],
    github: 'https://github.com/GONSTERS/gonsters-heptgon',
    site: 'https://www.gonsters.com/products',
  },
  {
    slug: 'pentagon',
    figure: 'monitor',
    published: true,
    group: 'digital',
    period: '2025 – 2026',
    title: 'Machine monitoring',
    name: l('Pentagon: every machine, live', 'Pentagon: jede Maschine, live'),
    kind: l('Product development at GONSTERS', 'Produktentwicklung bei GONSTERS'),
    overview: l('Pentagon shows the live state, history and alarms of the machines in a plant. Heptgon reads them at the edge, and they appear in Pentagon by themselves. It works with machine data alone and needs no connection to IT systems.', 'Pentagon zeigt Live-Zustand, Historie und Alarme der Maschinen eines Werks. Heptgon liest sie direkt an der Anlage aus, und sie erscheinen von selbst in Pentagon. Es arbeitet allein mit Maschinendaten und braucht keine Verbindung zu IT-Systemen.'),
    technologies: 'Unified Namespace, MQTT, OPC UA, Siemens S7, Modbus',
    features: [
      l('3D models of the machines with live values.', '3D-Modelle der Maschinen mit Livewerten.'),
      l('Automatic detection and recording of stops.', 'Automatische Erkennung und Erfassung von Stillständen.'),
      l('AI assistant for questions about the machines.', 'KI-Assistent für Fragen zu den Maschinen.'),
      l('Configurable alerts and KPIs.', 'Anpassbare Warnungen und KPIs.'),
    ],
    site: 'https://www.gonsters.com/products',
  },
  {
    slug: 'hexagon',
    figure: 'learning',
    published: true,
    group: 'digital',
    period: '2025 – 2026',
    title: 'Machine learning',
    name: l('Hexagon: learning what normal looks like', 'Hexagon: lernen, was normal ist'),
    kind: l('Product development at GONSTERS', 'Produktentwicklung bei GONSTERS'),
    overview: l('Hexagon adds machine learning to Pentagon. Its models are trained on the history of the plant’s own machines. When something changes, it shows which sensors are furthest from normal, so technicians know where to look.', 'Hexagon ergänzt Pentagon um Machine Learning. Die Modelle werden mit der Historie der eigenen Maschinen trainiert. Wenn sich etwas ändert, zeigt Hexagon, welche Sensoren am weitesten vom Normalzustand abweichen, damit die Technik weiß, wo sie suchen muss.'),
    features: [
      l('Anomaly detection that names the sensors behind each finding.', 'Anomalieerkennung, die zu jedem Befund die Sensoren nennt.'),
      l('Predictive maintenance with failure risk and remaining useful life.', 'Vorausschauende Wartung mit Ausfallrisiko und Restlebensdauer.'),
      l('Forecasts, for example of energy use or temperature.', 'Prognosen, zum Beispiel für Energieverbrauch oder Temperatur.'),
      l('Process mining that shows where steps wait or repeat.', 'Process Mining, das zeigt, wo Schritte warten oder sich wiederholen.'),
      l('Training, versions and live operation of the models in one place.', 'Training, Versionen und Live-Betrieb der Modelle an einem Ort.'),
    ],
    site: 'https://www.gonsters.com/products',
  },
  {
    slug: 'octagon',
    figure: 'knowledge',
    published: true,
    group: 'digital',
    period: '2025 – 2026',
    featured: true,
    title: 'Fully digital twin',
    name: l('Octagon: a digital twin that knows the orders', 'Octagon: ein digitaler Zwilling, der die Aufträge kennt'),
    kind: l('Product development at GONSTERS', 'Produktentwicklung bei GONSTERS'),
    overview: l('Octagon builds on Pentagon and Hexagon and connects them with IT. Orders, stock and maintenance data from ERP, MES and other systems join the machine data in one knowledge graph. People and AI agents can ask it questions, and it answers with its sources.', 'Octagon baut auf Pentagon und Hexagon auf und verbindet sie mit der IT. Aufträge, Bestände und Wartungsdaten aus ERP, MES und weiteren Systemen kommen mit den Maschinendaten in einem Wissensgraphen zusammen. Menschen und KI-Agenten können ihm Fragen stellen, und er antwortet mit Quellen.'),
    problem: l('A machine alarm says nothing about the order that depends on it. Answering that takes data from several systems at once.', 'Ein Maschinenalarm sagt nichts über den Auftrag, der davon abhängt. Für die Antwort braucht es Daten aus mehreren Systemen zugleich.'),
    technologies: 'Unified Namespace, ISA-95, OWL, MCP, ERP, MES, REST, SQL',
    architecture: l('A semantic layer gives each PLC address a meaning. Asset models and an ontology describe the plant, and the knowledge graph links machines, alarms, orders and materials. AI agents reach it through MCP, with read-only access.', 'Eine semantische Schicht gibt jeder SPS-Adresse eine Bedeutung. Asset-Modelle und eine Ontologie beschreiben das Werk, und der Wissensgraph verknüpft Maschinen, Alarme, Aufträge und Material. KI-Agenten greifen über MCP nur lesend darauf zu.'),
    features: [
      l('OEE and downtimes for each production order.', 'OEE und Stillstände für jeden Fertigungsauftrag.'),
      l('Impact analysis: what does a stop of this machine affect?', 'Auswirkungsanalyse: Was betrifft ein Stopp dieser Maschine?'),
      l('AI agents that work with machine and business data.', 'KI-Agenten, die mit Maschinen- und Geschäftsdaten arbeiten.'),
      l('Dashboards built from a question.', 'Dashboards, die aus einer Frage entstehen.'),
    ],
    site: 'https://www.gonsters.com/products',
  },
  {
    slug: 'automotive-poc',
    figure: 'line',
    published: true,
    group: 'digital',
    period: '2025 – 2026',
    featured: true,
    title: 'Proofs of concept in the automotive industry',
    name: l('Where does the waste come from?', 'Woher kommt der Ausschuss?'),
    kind: l('Proof of concept at GONSTERS', 'Proof of Concept bei GONSTERS'),
    overview: l('The digital twin in automotive production. In a case published by GONSTERS, an automotive company in Southeast Asia connected its production assets in one system and followed their OEE live.', 'Der digitale Zwilling in der Automobilproduktion. In einem von GONSTERS veröffentlichten Fall verband ein Automobilunternehmen in Südostasien seine Produktionsanlagen in einem System und verfolgte deren OEE live.'),
    problem: l('Waste had reached 8% of total output. The machines were modern, but performance and downtime were recorded by hand, often incompletely and too late to act on.', 'Der Ausschuss lag bei 8 % der Gesamtproduktion. Die Maschinen waren modern, aber Leistung und Stillstände wurden von Hand erfasst, oft unvollständig und zu spät, um zu reagieren.'),
    approach: [
      l('Connect all production assets in one system.', 'Alle Produktionsanlagen in einem System verbinden.'),
      l('Show OEE live and detect anomalies automatically.', 'OEE live anzeigen und Anomalien automatisch erkennen.'),
      l('Recommend corrective action with AI, for example a lower load when an injection machine runs hot.', 'Mit KI Gegenmaßnahmen empfehlen, zum Beispiel weniger Last, wenn eine Spritzgießmaschine zu heiß wird.'),
    ],
    result: l('GONSTERS reports 15% less production waste, 20% less downtime and 10% higher operator productivity after six months.', 'GONSTERS nennt nach sechs Monaten 15 % weniger Ausschuss, 20 % weniger Stillstand und 10 % höhere Produktivität der Bediener.'),
    site: 'https://www.gonsters.com/company/news/15-percent-waste-reduction-with-oee-monitoring',
  },
  {
    slug: 'iiot-production-logistics',
    figure: 'signals',
    published: true,
    group: 'digital',
    period: '2023 – 2025',
    featured: true,
    title: 'IIoT in production and logistics',
    name: l('A factory that reports back', 'Eine Fabrik, die sich meldet'),
    kind: l('Professional project at FLUX-GERÄTE', 'Berufliches Projekt bei FLUX-GERÄTE'),
    overview: l('Machines and production parts connected through industrial IoT, and that network tied into ERP and production planning, so production and logistics work with current master data.', 'Maschinen und Fertigungsteile über industrielles IoT vernetzt und dieses Netz in ERP und Produktionsplanung eingebunden, damit Produktion und Logistik mit aktuellen Stammdaten arbeiten.'),
    problem: l('Planning is only as reliable as the data behind it, and problems need to reach workers while they can still react.', 'Eine Planung ist nur so verlässlich wie ihre Daten, und Probleme müssen die Mitarbeitenden erreichen, solange sie noch reagieren können.'),
    approach: [
      l('Collect, filter and analyse data in real time to detect issues quickly.', 'Daten in Echtzeit erfassen, filtern und auswerten, um Probleme schnell zu erkennen.'),
      l('Connect ERP databases to analytics through a Unified Namespace.', 'ERP-Datenbanken über einen Unified Namespace an die Analytik anbinden.'),
      l('Define KPIs and use them to drive process improvements.', 'KPIs definieren und damit Prozesse verbessern.'),
    ],
    technologies: 'OPC UA, MQTT, InfluxDB, Grafana, Node-RED, Node.js, SQL, Python, React Native, proALPHA, Qlik',
    features: [l('Real-time data collection', 'Echtzeit-Datenerfassung'), l('Production data acquisition (BDE) platform with dashboard', 'Plattform zur Betriebsdatenerfassung (BDE) mit Dashboard'), l('Energy consumption measurement', 'Messung des Energieverbrauchs')],
  },
  {
    slug: 'thermal-oil-biogas',
    figure: 'loop',
    published: true,
    group: 'plants',
    period: '2018 – 2019',
    featured: true,
    title: 'Thermal Oil Plant and Biogas Plant',
    name: l('Heat from oil and biogas', 'Wärme aus Öl und Biogas'),
    kind: l('Project management and mechanical design at Maxxtec', 'Projektmanagement und Konstruktion bei Maxxtec'),
    overview: l('Thermal oil and biogas plants, heat recovery and burner conversions, managed from technical concept to delivery. The projects went to Indonesia, Malaysia, Pakistan, Japan and Hungary.', 'Thermalöl- und Biogasanlagen, Wärmerückgewinnung und Brennerumrüstungen, betreut vom technischen Konzept bis zur Lieferung. Die Projekte gingen nach Indonesien, Malaysia, Pakistan, Japan und Ungarn.'),
    approach: [
      l('Process diagrams, design and plant specifications.', 'Prozessdiagramme, Design- und Anlagenspezifikationen.'),
      l('Mechanical design of equipment.', 'Konstruktion der mechanischen Geräte.'),
      l('Schedules, part lists and orders.', 'Zeitpläne, Stücklisten und Bestellungen.'),
      l('Approval documents and hazard analysis.', 'Genehmigungsunterlagen und Gefährdungsanalyse.'),
    ],
    deliveries: [
      { title: l('2019'), items: [
        l('Fryer oil heater with burner and instruments (Pakistan)', 'Frittierölerhitzer mit Brenner und Instrumentierung (Pakistan)'),
        l('Air preheaters for dryer and thermal oil heaters (Indonesia)', 'Luftvorwärmer für Trockner und Thermalölerhitzer (Indonesien)'),
        l('Feasibility study for an energy plant running on palm oil mill residues (Indonesia)', 'Machbarkeitsstudie für eine Energieanlage mit Reststoffen einer Palmölmühle (Indonesien)'),
        l('Burner plate replacement (Indonesia)', 'Austausch der Brennerplatte (Indonesien)'),
        l('Thermal oil plant (Malaysia)', 'Thermalölanlage (Malaysia)'),
        l('Exhaust gas economizer for thermal oil (Hungary)', 'Abgas-Thermalöl-Economizer (Ungarn)'),
      ] },
      { title: l('2018'), items: [
        l('Conversion from diesel to natural gas with a replacement burner (Japan)', 'Umstellung von Diesel auf Erdgas mit Austauschbrenner (Japan)'),
        l('Exhaust gas heat exchanger (Indonesia)', 'Abgaswärmetauscher (Indonesien)'),
        l('Thermal oil plant and biogas plant (Indonesia)', 'Thermalöl- und Biogasanlage (Indonesien)'),
        l('Exhaust gas economizer for feed water (Indonesia)', 'Abgas-Speisewasser-Economizer (Indonesien)'),
      ] },
    ],
  },
  {
    slug: 'steam-turbines',
    figure: 'steam',
    published: true,
    group: 'plants',
    period: '2015 – 2018',
    featured: true,
    title: 'LP Inner Casing Fabrication and LP Steam Turbine Assembly (SST-4000 and SST-5000)',
    name: l('Steam turbines for power plants', 'Dampfturbinen für Kraftwerke'),
    kind: l('Project leadership at Siemens', 'Projektleitung bei Siemens'),
    overview: l('Low-pressure turbines in the 120 to 500 MW range, built in Cilegon, Indonesia, for power plants in eight countries. I led the casing fabrication and the turbine assembly.', 'Niederdruckturbinen im Bereich von 120 bis 500 MW, gebaut in Cilegon, Indonesien, für Kraftwerke in acht Ländern. Ich leitete die Gehäusefertigung und die Turbinenmontage.'),
    approach: [
      l('Low-pressure turbine assembly for combined cycle power plants.', 'Montage von Niederdruckturbinen für GuD-Kraftwerke.'),
      l('Fabrication of low-pressure inner casings.', 'Fertigung von Niederdruck-Innengehäusen.'),
      l('Shaft seal and compensator casings, taken over in 2016.', 'Wellendichtungs- und Kompensatorgehäuse, übernommen im Jahr 2016.'),
      l('Responsible for cost, quality, scope and on-time delivery.', 'Verantwortung für Kosten, Qualität, Umfang und Termintreue.'),
    ],
    technologies: 'SST-4000, SST-5000',
    deliveries: [
      { title: l('Inner casings', 'Innengehäuse'), items: [
        l('Jazan, units 40 and 50 (Saudi Arabia)', 'Jazan, Block 40 und 50 (Saudi-Arabien)'),
        l('Umm Al Houl Power, units 10 and 20 (Qatar)', 'Umm Al Houl Power, Block 10 und 20 (Katar)'),
        l('Pampa Sul (Brazil)', 'Pampa Sul (Brasilien)'),
        l('Uppur 1 and 2 (India)', 'Uppur 1 und 2 (Indien)'),
        l('AES Huntington and AES Los Alamitos (USA)', 'AES Huntington und AES Los Alamitos (USA)'),
        l('Attarat (Jordan)', 'Attarat (Jordanien)'),
      ] },
      { title: l('Turbine assembly, all in the USA', 'Turbinenmontage, alle in den USA'), items: [
        l('Duke Energy Lee'),
        l('Hummel Station'),
        l('CPV Valley'),
        l('Lordstown'),
        l('Panda Mattawoman'),
        l('Westmoreland'),
      ] },
      { title: l('Shaft seal and compensator casings', 'Wellendichtungs- und Kompensatorgehäuse'), items: [
        l('Valle de México (Mexico)', 'Valle de México (Mexiko)'),
        l('St. Joseph (USA)'),
        l('Beni Suef, Al Burullus and New Capital (Egypt)', 'Beni Suef, Al Burullus und New Capital (Ägypten)'),
      ] },
    ],
  },
  {
    slug: 'steam-turbine-valve',
    figure: 'valve',
    published: true,
    group: 'research',
    period: '2021 – 2022',
    featured: true,
    title: 'Numerical Study of Geometric Modifications of a Steam Turbine Control Valve and their Influence on Operational Stability',
    name: l('When a steam valve starts to shake', 'Wenn ein Dampfventil zu schwingen beginnt'),
    kind: l('Research, master’s thesis at TU Dresden', 'Forschung, Masterarbeit an der TU Dresden'),
    overview: l('How do changes to the geometry of a steam turbine control valve affect its stability? Experiments and simulations on a scaled valve had looked at an unstable spherical valve head. The thesis searched for a better shape.', 'Wie beeinflussen Geometrieänderungen am Stellventil einer Dampfturbine dessen Stabilität? Experimente und Simulationen an einem skalierten Ventil hatten einen instabilen kugelförmigen Ventilkopf untersucht. Die Masterarbeit suchte nach einer besseren Form.'),
    approach: [
      l('Take geometric modifications from the literature and mesh them, along with the reference valve, as a simplified model.', 'Geometrieänderungen aus der Literatur übernehmen und zusammen mit dem Referenzventil als vereinfachtes Modell vernetzen.'),
      l('Run transient simulations at selected operating points.', 'Transiente Simulationen an ausgewählten Betriebspunkten.'),
      l('Compare forces, pressure trends and flow stability with the reference geometry.', 'Vergleich von Kräften, Druckverläufen und Strömungsstabilität mit der Referenzgeometrie.'),
    ],
    result: l('The comparison identified improved geometries.', 'Der Vergleich ergab verbesserte Geometrien.'),
    technologies: 'ANSYS CFX, ICEM CFD',
  },
  {
    slug: 'chocolate-flow',
    figure: 'pipe',
    published: true,
    group: 'research',
    period: '2020 – 2021',
    featured: true,
    title: 'Configuration of a simulation model for flow in pipes partially filled with chocolate',
    name: l('Chocolate in a pipe', 'Schokolade im Rohr'),
    kind: l('Research project at TU Dresden', 'Forschungsprojekt an der TU Dresden'),
    overview: l('When a factory changes recipes, new chocolate pushes the old chocolate out of the pipes. A simulation model of the pipe as a basis for studying that flushing.', 'Beim Sortenwechsel schiebt neue Schokolade die alte aus den Rohren. Ein Simulationsmodell des Rohrs als Grundlage, um dieses Spülen zu untersuchen.'),
    problem: l('Chocolate has a yield stress: it does not flow until it is pushed hard enough. Surface tension and a second phase add to that.', 'Schokolade hat eine Fließgrenze: Sie fließt erst, wenn genug Kraft wirkt. Dazu kommen Oberflächenspannung und eine zweite Phase.'),
    approach: [
      l('Integrate adaptive mesh refinement into an OpenFOAM solver.', 'Integration adaptiver Netzverfeinerung in einen OpenFOAM-Solver.'),
      l('Find efficient refinement parameters with a test case.', 'Effiziente Verfeinerungsparameter an einem Testfall bestimmen.'),
      l('Derive a simplified starting distribution of chocolate for flushing simulations.', 'Ableitung einer vereinfachten Anfangsverteilung der Schokolade für Spülsimulationen.'),
    ],
    technologies: 'OpenFOAM',
  },
  {
    slug: 'molten-salt-reactor',
    figure: 'reactor',
    published: true,
    group: 'research',
    period: '2011 – 2012',
    featured: true,
    title: 'Preliminary Design of Passive Post Shutdown System in Innovative Molten Salt Reactor',
    name: l('A reactor that cools itself', 'Ein Reaktor, der sich selbst kühlt'),
    kind: l('Design project at Universitas Gadjah Mada', 'Entwurfsprojekt an der Universitas Gadjah Mada'),
    overview: l('Preliminary design of a passive cooling system for a molten salt reactor after shutdown. Two publications on severe accident conditions deal with the same system.', 'Vorentwurf eines passiven Kühlsystems für einen Salzschmelzereaktor nach der Abschaltung. Zwei Veröffentlichungen zu schweren Störfällen behandeln dasselbe System.'),
    problem: l('A reactor keeps producing heat after it is switched off. A passive system has to remove that heat without relying on active components such as pumps.', 'Ein Reaktor erzeugt auch nach dem Abschalten Wärme. Ein passives System muss sie abführen, ohne auf aktive Komponenten wie Pumpen angewiesen zu sein.'),
  },
  {
    slug: 'gas-turbine-combustor',
    figure: 'burner',
    published: true,
    group: 'plants',
    period: '2017 – 2018',
    title: 'Combustion Chamber of Heavy Duty Siemens Gas Turbine SGT-2000E',
    name: l('The hot end of a gas turbine', 'Das heiße Ende einer Gasturbine'),
    kind: l('Project leadership at Siemens', 'Projektleitung bei Siemens'),
    overview: l('Manufacturing the silo combustion chambers of the SGT-2000E heavy-duty gas turbine. I led the execution of these projects with a cross-functional team.', 'Fertigung der Silobrennkammern der Gasturbine SGT-2000E. Ich leitete die Durchführung dieser Projekte mit einem funktionsübergreifenden Team.'),
    approach: [
      l('Reduce non-conformance costs.', 'Senkung der Fehlerkosten.'),
      l('Improve quality, cost and schedule.', 'Verbesserung von Qualität, Kosten und Terminen.'),
      l('Work directly with the customer.', 'Direkte Zusammenarbeit mit dem Kunden.'),
    ],
    technologies: 'SGT-2000E',
    deliveries: [
      { title: l('Delivered', 'Ausgeliefert'), items: [
        l('Khurais (Saudi Arabia)', 'Khurais (Saudi-Arabien)'),
        l('Sudan'),
        l('Manchester (USA), flame tube', 'Manchester (USA), Flammrohr'),
        l('Baytown (USA), flame tube', 'Baytown (USA), Flammrohr'),
        l('Sudan 1 and 2, flame tubes', 'Sudan 1 und 2, Flammrohre'),
      ] },
      { title: l('Also managed', 'Außerdem betreut'), items: [
        l('Marzahn (Germany)', 'Marzahn (Deutschland)'),
        l('Nanpu (Taiwan)'),
        l('Grozny (Chechnya)', 'Grosny (Tschetschenien)'),
        l('Tripoli (Libya)', 'Tripolis (Libyen)'),
      ] },
    ],
  },
  {
    slug: 'timika-turbines',
    figure: 'turbines',
    published: true,
    group: 'plants',
    period: '2014 – 2017',
    title: 'PLTU Timika 4 x 7 MW Project (relocated to Sorong)',
    name: l('Four turbines for Papua', 'Vier Turbinen für Papua'),
    kind: l('Professional project at Siemens', 'Berufliches Projekt bei Siemens'),
    overview: l('Four industrial steam turbine sets of 7 MW each, built in Indonesia for the Timika project and later relocated to Sorong. Each set came with gearbox, base frame, oil tank, titanium-tube condenser, generator auxiliaries, electrical equipment and controls.', 'Vier Industriedampfturbinensätze mit je 7 MW, gebaut in Indonesien für das Projekt Timika und später nach Sorong verlegt. Jeder Satz umfasste Getriebe, Grundrahmen, Öltank, Titanrohrkondensator, Generatorhilfssysteme, Elektrik und Steuerung.'),
    approach: [
      l('Order management, from SAP material master to expediting.', 'Auftragsmanagement, vom SAP-Materialstamm bis zur Terminverfolgung.'),
      l('Scheduling and quality control for manufacturing and rework.', 'Terminplanung und Qualitätskontrolle für Fertigung und Nacharbeit.'),
      l('Assembly sequence for the SST-140, prepared alongside assembly training on a small turbine, and non-conformance reports with engineering in Görlitz.', 'Montagereihenfolge der SST-140, erarbeitet parallel zu einem Montagetraining an einer kleinen Turbine, und Abweichungsberichte mit der Entwicklung in Görlitz.'),
      l('Use of components from local manufacturers.', 'Einsatz von Komponenten lokaler Hersteller.'),
    ],
    technologies: 'SST-140, SAP',
  },
  {
    slug: 'electricity-market',
    figure: 'grid',
    published: true,
    group: 'research',
    period: '2021',
    title: 'Analysis of the advantages and disadvantages of flow-based market coupling vs. nodal pricing at different zone sizes',
    name: l('What should electricity cost, and where?', 'Was soll Strom kosten, und wo?'),
    kind: l('Study project at TU Dresden', 'Studienprojekt an der TU Dresden'),
    overview: l('Electricity is traded between bidding zones, for example countries, and power lines limit how much can be exchanged. Lines inside a zone matter too, not only those between zones. The project compared flow-based market coupling with nodal pricing at different zone sizes.', 'Strom wird zwischen Gebotszonen gehandelt, zum Beispiel Ländern, und Leitungen begrenzen den Austausch. Dabei zählen auch die Leitungen innerhalb einer Zone, nicht nur die zwischen den Zonen. Das Projekt verglich lastflussbasierte Marktkopplung mit Knotenpreisen bei unterschiedlichen Zonengrößen.'),
  },
  {
    slug: 'annular-flow',
    figure: 'film',
    published: true,
    group: 'research',
    period: '2013',
    title: 'Experimental and Numerical Studies for Downward Vertical Air-Water Annular Two-phase Flow',
    name: l('Water on the wall, air in the middle', 'Wasser an der Wand, Luft in der Mitte'),
    kind: l('Master’s thesis at Universitas Gadjah Mada', 'Masterarbeit an der Universitas Gadjah Mada'),
    overview: l('Experiments and simulations of air and water flowing down a vertical pipe, where the water forms a thin film on the wall. A related publication measures that film with digital image processing.', 'Experimente und Simulationen zu Luft und Wasser, die ein senkrechtes Rohr hinabströmen, wobei das Wasser einen dünnen Film an der Wand bildet. Eine zugehörige Veröffentlichung misst diesen Film mit digitaler Bildverarbeitung.'),
  },
  {
    slug: 'dashboard-demo',
    published: false, // /dashboard returned 502 on 2026-12-23. Set to true once it is back.
    group: 'digital',
    period: '',
    name: l('Industrial dashboard demo', 'Demo eines Industrie-Dashboards'),
    kind: l('Personal demo', 'Persönliche Demo'),
    overview: l('A demonstration dashboard hosted on this domain.', 'Ein Demo-Dashboard unter dieser Domain.'),
    technologies: 'Node-RED, uibuilder',
    demo: '/dashboard/',
  },
  // Candidates: publish only after ownership, maturity and disclosure permission are confirmed.
  draft('nexus', 'Shopfloor Digital Twin / Nexus', l('Industrial digitalization')),
  draft('industrial-ai', 'Industrial AI Experiments', l('Machine learning & manufacturing')),
  draft('kami', 'KAMI', l('AI assistant concept')),
]

export const projects = allProjects.filter((p) => p.published)

export const projectGroups: { id: Project['group']; name: L }[] = [
  { id: 'digital', name: l('Digital factory', 'Digitale Fabrik') },
  { id: 'plants', name: l('Turbines and plants', 'Turbinen und Anlagen') },
  { id: 'research', name: l('Research', 'Forschung') },
]
