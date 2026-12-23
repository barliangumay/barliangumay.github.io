import { l } from './types'

export const stages = [
  { id: 'machine', name: l('Physical machine', 'Physische Maschine'),
    text: l('Everything starts with equipment that heats, spins, wears and stops. Mechanics and thermodynamics describe what it can do and how it fails.', 'Alles beginnt mit Anlagen, die warm werden, rotieren, verschleißen und stehen bleiben. Mechanik und Thermodynamik beschreiben, was sie leisten und wie sie ausfallen.'),
    tech: 'ANSYS CFX, OpenFOAM, FEM', job: 'siemens' },
  { id: 'sensors', name: l('Sensors & signals', 'Sensoren & Signale'),
    text: l('Sensors and PLCs turn physical behaviour into signals. Signal processing separates useful changes from noise.', 'Sensoren und SPS machen aus physischem Verhalten Signale. Signalverarbeitung trennt relevante Änderungen vom Rauschen.'),
    tech: 'PLC, Modbus, Python', job: 'bosch' },
  { id: 'connectivity', name: l('Connectivity', 'Konnektivität'),
    text: l('Industrial connectivity lets machines and software exchange information using protocols such as OPC UA and MQTT.', 'Industrielle Konnektivität lässt Maschinen und Software über Protokolle wie OPC UA und MQTT Informationen austauschen.'),
    tech: 'OPC UA, MQTT, Modbus, Unified Namespace', job: 'energy' },
  { id: 'data', name: l('Data processing', 'Datenverarbeitung'),
    text: l('Readings are stored with timestamps, given context such as order or machine, and turned into figures people can act on.', 'Messwerte werden mit Zeitstempel gespeichert, mit Kontext wie Auftrag oder Maschine versehen und zu Kennzahlen verdichtet, mit denen man handeln kann.'),
    tech: 'InfluxDB, PostgreSQL, SQL, Node-RED, Grafana', job: 'flux' },
  { id: 'twin', name: l('Digital twin', 'Digitaler Zwilling'),
    text: l('A digital twin connects information from a physical system with digital models for monitoring, analysis and simulation.', 'Ein digitaler Zwilling verbindet Informationen eines physischen Systems mit digitalen Modellen für Monitoring, Analyse und Simulation.'),
    tech: 'AWS IoT SiteWise, asset models, 3D', job: 'gonsters' },
  { id: 'ai', name: l('AI & analytics', 'KI & Analytik'),
    text: l('Machine data can support anomaly detection, predictive maintenance and operational analysis. The models are only as good as the data below them.', 'Maschinendaten können Anomalieerkennung, Predictive Maintenance und Betriebsanalysen unterstützen. Die Modelle sind nur so gut wie die Daten darunter.'),
    tech: 'Machine learning, knowledge graphs, agentic AI, MCP', job: 'energy' },
]
