import { Injectable } from '@angular/core';
import {
  CaseStudy,
  ExperienceItem,
  SecondaryService,
  Service,
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class ContentService {
  /* ------------------------------------------------------------------ */
  /* Servicios: solo tres se venden activamente.                         */
  /* ------------------------------------------------------------------ */
  readonly services: Service[] = [
    {
      id: 'whatsapp',
      name: { es: 'Asistente de WhatsApp con IA', en: 'AI assistant for WhatsApp' },
      promise: {
        es: 'Tu WhatsApp contesta y agenda citas, también de noche.',
        en: 'Your WhatsApp replies and books appointments, even at night.',
      },
      problem: {
        es: 'Mensajes sin contestar fuera de horario, citas que se pierden y alguien del equipo respondiendo lo mismo cincuenta veces al día.',
        en: 'Messages left unanswered after hours, missed appointments, and someone on the team typing the same reply fifty times a day.',
      },
      forWhom: {
        es: 'Negocios que viven de una agenda: clínicas veterinarias, consultorios, talleres, inmobiliarias, gimnasios, canchas.',
        en: 'Businesses that run on a calendar: vet clinics, practices, garages, real estate, gyms, sports courts.',
      },
      includes: {
        es: [
          'Respuestas a las preguntas frecuentes, sacadas de la información de tu negocio',
          'Toma de citas y recordatorios automáticos',
          'Paso a una persona cuando la conversación lo necesita',
          'Un panel sencillo para ver todas las conversaciones',
          'Informe mensual: mensajes atendidos, citas, horas ahorradas',
        ],
        en: [
          'Answers to common questions, based only on your business information',
          'Appointment booking and automatic reminders',
          'Hand-off to a person when the conversation needs it',
          'A simple panel to see every conversation',
          'Monthly report: messages handled, bookings, hours saved',
        ],
      },
      timeline: { es: '2 a 4 semanas', en: '2 to 4 weeks' },
      price: {
        es: 'Desde USD 750 + cuota mensual desde USD 60',
        en: 'From USD 750 + monthly fee from USD 60',
      },
      priceNote: {
        es: 'Precio para Ecuador. En España e internacional, desde USD 2.000. Los mensajes de Meta y el uso del modelo de IA se cobran aparte, a precio de coste.',
        en: 'Price for Ecuador. In Spain and internationally, from USD 2,000. Meta messaging fees and AI model usage are billed separately, at cost.',
      },
    },
    {
      id: 'automatizacion',
      name: { es: 'Sprint de automatización', en: 'Automation sprint' },
      promise: {
        es: 'En dos semanas, una tarea menos que hacer a mano.',
        en: 'In two weeks, one less task done by hand.',
      },
      problem: {
        es: 'Datos que se copian entre Excel, el correo y otro sistema. Reportes que alguien arma cada lunes. Formularios que todavía son de papel.',
        en: 'Data copied between spreadsheets, email and another system. Reports someone builds by hand every Monday. Forms that are still on paper.',
      },
      forWhom: {
        es: 'Pymes de 5 a 50 personas: despachos, distribuidoras, inmobiliarias.',
        en: 'Companies of 5 to 50 people: firms, distributors, real estate agencies.',
      },
      includes: {
        es: [
          'Diagnóstico del proceso (se descuenta si seguimos adelante)',
          'Mapa de cómo funciona hoy y cómo funcionará',
          'Automatización de un flujo completo',
          'Documentación y una hora de formación para tu equipo',
        ],
        en: [
          'Process diagnosis (deducted if we go ahead)',
          'A map of how it works today and how it will work',
          'Automation of one complete workflow',
          'Documentation and a one-hour training session',
        ],
      },
      timeline: { es: '2 semanas', en: '2 weeks' },
      price: {
        es: 'Desde USD 700 · diagnóstico desde USD 120',
        en: 'From USD 700 · diagnosis from USD 120',
      },
      priceNote: {
        es: 'Precio para Ecuador. En España e internacional, desde USD 1.500 y diagnóstico desde 250 €.',
        en: 'Price for Ecuador. In Spain and internationally, from USD 1,500 and diagnosis from €250. The price is fixed before we start.',
      },
    },
    {
      id: 'rescate',
      name: { es: 'Rescate de aplicaciones críticas', en: 'Critical application rescue' },
      promise: {
        es: 'Estabilizo y modernizo el sistema que no se puede caer, sin parar producción.',
        en: 'I stabilise and modernise the system that cannot go down, without stopping production.',
      },
      problem: {
        es: 'Una aplicación de la que depende el negocio, con código antiguo, sin pruebas y que nadie se atreve a tocar. Cada cambio da miedo, las pantallas van lentas y quien la hizo ya no está. La IA genera código en minutos, pero no responde de lo que rompe en producción.',
        en: 'An application the business depends on, with old code, no tests, and nobody willing to touch it. Every change is scary, screens are slow and the people who built it are gone. AI writes code in minutes, but it does not answer for what breaks in production.',
      },
      forWhom: {
        es: 'Empresas y equipos con una aplicación Angular o web crítica (operaciones, banca, salud, logística) y poco margen para errores.',
        en: 'Companies and teams with a critical Angular or web application (operations, banking, health, logistics) and little room for error.',
      },
      includes: {
        es: [
          'Auditoría escrita: riesgos, deuda técnica y rendimiento, ordenados por impacto',
          'Pruebas de seguridad antes de tocar nada, para que cada cambio se pueda verificar',
          'Plan por fases con hitos y vuelta atrás, sin parar producción',
          'Migración y mejoras (Angular moderno, Signals, rendimiento), con IA como herramienta y revisión humana de cada cambio',
          'Documentación y traspaso para que tu equipo pueda mantenerlo solo',
        ],
        en: [
          'Written audit: risks, technical debt and performance, ranked by impact',
          'Safety-net tests before touching anything, so every change can be verified',
          'Phased plan with milestones and rollback, without stopping production',
          'Migration and improvements (modern Angular, Signals, performance), using AI as a tool with human review of every change',
          'Documentation and handover so your team can maintain it alone',
        ],
      },
      timeline: {
        es: 'Auditoría en 1 semana · rescate de 1 a 6 meses',
        en: 'Audit in 1 week · rescue over 1 to 6 months',
      },
      price: {
        es: 'Auditoría desde 900 € · después, por fases o desde 450 € por jornada',
        en: 'Audit from €900 · then by phase, or from €450 per day',
      },
      priceNote: {
        es: 'La auditoría se descuenta si seguimos adelante. Trabajo en remoto y dentro de tu equipo.',
        en: 'The audit fee is deducted if we go ahead. I work remotely, inside your team.',
      },
    },
  ];

  readonly otherServices: SecondaryService[] = [
    {
      name: { es: 'Asistente de conocimiento interno', en: 'Internal knowledge assistant' },
      line: {
        es: 'Preguntas sobre tus manuales y documentos, con la fuente citada. Si no está en la documentación, responde "no lo sé".',
        en: 'Questions over your manuals and documents, with the source cited. If it is not in the docs, it says "I don\'t know".',
      },
    },
    {
      name: { es: 'Software a medida y MVP', en: 'Custom software and MVPs' },
      line: {
        es: 'Para negocios que ya superaron WhatsApp y Excel. Especificación escrita antes de empezar, entrega por hitos.',
        en: 'For businesses that have outgrown WhatsApp and spreadsheets. Written spec before we start, delivered in milestones.',
      },
    },
    {
      name: { es: 'Funciones de IA en tu producto', en: 'AI features in your product' },
      line: {
        es: 'Búsqueda, resúmenes o clasificación dentro de una app existente, con control de calidad y de coste por uso.',
        en: 'Search, summaries or classification inside an existing app, with quality checks and per-token cost control.',
      },
    },
    {
      name: { es: 'Mantenimiento mensual', en: 'Monthly maintenance' },
      line: {
        es: 'Actualizaciones, copias de seguridad, monitorización y unas horas de cambios al mes.',
        en: 'Updates, backups, monitoring and a few hours of changes each month.',
      },
    },
  ];

  /* ------------------------------------------------------------------ */
  /* Casos                                                               */
  /* ------------------------------------------------------------------ */
  readonly cases: CaseStudy[] = [
    {
      id: 'datalog',
      title: 'DataLog Intelligence',
      kind: { es: 'IA aplicada · Proyecto propio', en: 'Applied AI · Own project' },
      client: { es: 'Proyecto propio', en: 'Own project' },
      year: '2026',
      summary: {
        es: 'Un sistema que detecta anomalías, busca el procedimiento correcto y explica la causa citando la fuente. Cuando la documentación no tiene la respuesta, lo dice.',
        en: 'A system that detects anomalies, finds the right runbook and explains the likely cause with a citation. When the documentation has no answer, it says so.',
      },
      role: { es: 'Diseño, desarrollo y arquitectura', en: 'Design, build and architecture' },
      problem: {
        es: 'La mayoría de los asistentes con IA responden siempre, aunque no sepan. En operaciones eso es peligroso: una explicación inventada para una caída de servicio hace perder más tiempo que no tener ninguna. Quería comprobar si se puede construir un asistente que solo hable con pruebas.',
        en: 'Most AI assistants always answer, even when they don\'t know. In operations that is dangerous: a made-up explanation for an outage wastes more time than no explanation at all. I wanted to see whether you can build an assistant that only speaks with evidence.',
      },
      solution: {
        es: 'Los eventos entran por una interfaz común, un servicio en Python detecta picos y valores atípicos, y los manuales de operación se trocean e indexan en PostgreSQL con pgvector. Cuando aparece una anomalía, el agente recupera los fragmentos relevantes con búsqueda híbrida y redacta un diagnóstico que cita el documento exacto. Si la evidencia no alcanza un umbral, se abstiene y lo deja registrado. También avisa cuando dos versiones de un manual se contradicen, en lugar de elegir una al azar.',
        en: 'Events come in through a common interface, a Python service detects spikes and outliers, and runbooks are chunked and indexed in PostgreSQL with pgvector. When an anomaly appears, the agent retrieves the relevant passages with hybrid search and writes a diagnosis that cites the exact document. If the evidence is below a threshold, it abstains and logs it. It also flags when two versions of a runbook disagree, instead of picking one.',
      },
      result: {
        es: 'Seis entregas especificadas con OpenSpec y archivadas: ingesta, detección, recuperación, agente de diagnóstico, abstención y un panel con coste, tokens y latencia de cada diagnóstico. Es la base técnica del servicio de asistente de conocimiento interno.',
        en: 'Six increments specified with OpenSpec and archived: ingestion, detection, retrieval, diagnosis agent, abstention, and a dashboard showing cost, tokens and latency per diagnosis. It is the technical base of my internal knowledge assistant service.',
      },
      architecture: [
        { label: 'Fuentes de eventos', detail: { es: 'HTTP hoy; MQTT para hardware real especificado', en: 'HTTP today; MQTT for real hardware specified' } },
        { label: 'API · NestJS', detail: { es: 'Ingesta, persistencia y orquestación', en: 'Ingestion, persistence and orchestration' } },
        { label: 'Detección · Python', detail: { es: 'Picos, ráfagas y valores atípicos', en: 'Spikes, bursts and outliers' } },
        { label: 'PostgreSQL + pgvector', detail: { es: 'Eventos, manuales troceados y embeddings', en: 'Events, chunked runbooks and embeddings' } },
        { label: 'Agente de diagnóstico', detail: { es: 'Búsqueda híbrida, cita la fuente o se abstiene', en: 'Hybrid search, cites the source or abstains' } },
        { label: 'Panel · Angular 19', detail: { es: 'Eventos en vivo, anomalías, coste por diagnóstico', en: 'Live events, anomalies, cost per diagnosis' } },
      ],
      stack: ['NestJS', 'Python', 'PostgreSQL', 'pgvector', 'Claude API', 'Angular 19', 'OpenSpec'],
      quote: {
        es: 'Un "no está en la documentación" a tiempo vale más que una respuesta segura y equivocada.',
        en: 'A timely "it\'s not in the documentation" is worth more than a confident wrong answer.',
      },
    },
    {
      id: 'vy-vortex',
      title: 'VY Vortex',
      kind: { es: 'Aviación · Tiempo real', en: 'Aviation · Real time' },
      client: { es: 'Vueling Airlines, vía Capitole', en: 'Vueling Airlines, via Capitole' },
      year: '2024–2026',
      summary: {
        es: 'La consola donde operaciones reubica pasajeros cuando un vuelo se cancela. Sustituyó tres herramientas y redujo un 30 % las interacciones manuales.',
        en: 'The console operations uses to rebook passengers when a flight is cancelled. It replaced three tools and cut manual interactions by 30%.',
      },
      role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
      problem: {
        es: 'Ante una disrupción, el equipo trabajaba con tres sistemas antiguos que no se sincronizaban. Había que reconstruir el estado de cada vuelo saltando entre pestañas, con cientos de pasajeros esperando. La primera versión que hicimos tampoco funcionó: mostraba todos los datos a la vez. La operadora más veterana lo resumió así: "En una incidencia no leo, escaneo. Aquí no encuentro lo urgente".',
        en: 'During a disruption, the team worked across three legacy systems that didn\'t sync. They had to rebuild each flight\'s state by jumping between tabs, with hundreds of passengers waiting. Our first version didn\'t work either: it showed everything at once. The most senior operator put it simply: "In an incident I don\'t read, I scan. Here I can\'t find what\'s urgent."',
      },
      solution: {
        es: 'Rehicimos la jerarquía de la información. Primero se ven solo los indicadores clave de cada vuelo: estado por color y plazas libres. El detalle (pasajeros con asistencia, conexiones en riesgo) se carga cuando el operador abre un vuelo. Los datos llegan por WebSocket y el estado local vive en Signals. La reubicación se hace arrastrando pasajeros de un vuelo a otro con Angular CDK; la interfaz responde al instante y el guardado ocurre en segundo plano.',
        en: 'We rebuilt the information hierarchy. At first glance you only see each flight\'s key indicators: colour-coded status and free seats. Details (passengers needing assistance, at-risk connections) load when the operator opens a flight. Data arrives over WebSocket and local state lives in Signals. Rebooking is drag and drop between flights with Angular CDK; the UI responds instantly and saving happens in the background.',
      },
      result: {
        es: 'Una sola consola en lugar de tres. Un 30 % menos de interacciones manuales y tiempos de resolución de incidencias más cortos.',
        en: 'One console instead of three. 30% fewer manual interactions and shorter incident resolution times.',
      },
      architecture: [
        { label: 'Sistemas de vuelos y reservas', detail: { es: 'Tres fuentes heredadas', en: 'Three legacy sources' } },
        { label: 'Backend de operaciones', detail: { es: 'Unifica y publica cambios', en: 'Unifies and publishes changes' } },
        { label: 'WebSocket', detail: { es: 'Colas en vivo por vuelo', en: 'Live queues per flight' } },
        { label: 'Angular 19 · Signals · NgRx', detail: { es: 'Estado local y revelación progresiva', en: 'Local state and progressive disclosure' } },
        { label: 'Angular CDK', detail: { es: 'Reubicación con arrastrar y soltar', en: 'Drag-and-drop rebooking' } },
      ],
      stack: ['Angular 19', 'Signals', 'NgRx', 'RxJS', 'WebSocket', 'Angular CDK', 'Azure'],
      quote: {
        es: 'Con prisa nadie lee. La pantalla tiene que ordenar la información por ti.',
        en: 'Nobody reads under pressure. The screen has to sort the information for you.',
      },
    },
    {
      id: 'pegasi',
      title: 'Pegasi',
      kind: { es: 'Salud · Oncología', en: 'Healthcare · Oncology' },
      client: { es: 'Pegasi, vía Nisum', en: 'Pegasi, via Nisum' },
      year: '2021–2024',
      summary: {
        es: 'Plataforma de seguimiento de pacientes oncológicos en Chile. Pensada para médicos que la consultan después de muchas horas de guardia.',
        en: 'A monitoring platform for oncology patients in Chile. Built for doctors who use it many hours into a shift.',
      },
      role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
      problem: {
        es: 'En oncología el historial de un paciente es largo y cada dato importa. Las herramientas clínicas suelen enseñarlo todo a la vez, y una pantalla lenta o ruidosa cansa y provoca errores de lectura. Además, varios equipos tenían que trabajar sobre la misma plataforma sin bloquearse.',
        en: 'In oncology a patient\'s history is long and every data point matters. Clinical tools tend to show everything at once, and a slow or noisy screen tires people and causes misreadings. On top of that, several teams had to work on the same platform without blocking each other.',
      },
      solution: {
        es: 'Dividimos la plataforma en micro-frontends de Angular, con un BFF en NestJS que agrupa las llamadas al backend. Cada vista carga los datos del tratamiento a medida que el médico los pide, no de golpe. Las actualizaciones llegan por WebSocket. La accesibilidad (WCAG 2.1 AA) fue un requisito desde el primer día: marcado semántico, contraste y uso completo con teclado.',
        en: 'We split the platform into Angular micro-frontends, with a NestJS BFF that groups backend calls. Each view loads treatment data as the doctor asks for it, not all at once. Updates arrive over WebSocket. Accessibility (WCAG 2.1 AA) was a requirement from day one: semantic markup, contrast and full keyboard use.',
      },
      result: {
        es: 'Pegasi salió al mercado como el primer software de su tipo en Chile, con módulos que se despliegan por separado y cumpliendo WCAG 2.1 AA.',
        en: 'Pegasi launched as the first software of its kind in Chile, with independently deployed modules and WCAG 2.1 AA compliance.',
      },
      architecture: [
        { label: 'Micro-frontends · Angular', detail: { es: 'Un módulo por área clínica', en: 'One module per clinical area' } },
        { label: 'BFF · NestJS', detail: { es: 'Agrupa y adapta las llamadas', en: 'Groups and shapes calls' } },
        { label: 'WebSocket', detail: { es: 'Cambios en vivo del paciente', en: 'Live patient updates' } },
        { label: 'Servicios + MongoDB', detail: { es: 'Historial y tratamientos', en: 'History and treatments' } },
      ],
      stack: ['Angular', 'Micro-frontends', 'NestJS', 'MongoDB', 'WebSocket', 'WCAG 2.1 AA'],
      quote: {
        es: 'La pregunta que filtraba cada decisión: ¿esto se entiende rápido a las doce horas de guardia?',
        en: 'The question behind every decision: is this quick to read twelve hours into a shift?',
      },
    },
  ];

  /** Trabajo adicional que aparece en el perfil, sin caso completo. */
  readonly otherWork = [
    {
      title: 'VY People',
      client: { es: 'Vueling Airlines', en: 'Vueling Airlines' },
      line: {
        es: 'Renovación de la herramienta de prevención de riesgos laborales y AenaBadge, el flujo de aprobación para acreditaciones aeroportuarias de AENA.',
        en: 'Renewal of the workplace-safety tool and AenaBadge, the approval flow for AENA airport accreditations.',
      },
    },
    {
      title: 'One Stop Shop',
      client: { es: 'Banco BCI', en: 'Banco BCI' },
      line: {
        es: 'Portal bancario hecho de micro-frontends independientes que comparten un sistema de diseño.',
        en: 'Banking portal built from independent micro-frontends sharing one design system.',
      },
    },
    {
      title: 'UMBRAL',
      client: { es: 'Proyecto propio · IoT · en desarrollo', en: 'Own project · IoT · in progress' },
      line: {
        es: 'Control de acceso físico para instalaciones industriales y portuarias. La puerta decide en local aunque se caiga la red, porque forma parte de la vía de evacuación.',
        en: 'Physical access control for industrial and port facilities. The door decides locally even if the network is down, because it is part of the evacuation route.',
      },
    },
  ];

  /* ------------------------------------------------------------------ */
  /* Trayectoria                                                         */
  /* ------------------------------------------------------------------ */
  readonly experiences: ExperienceItem[] = [
    {
      role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
      period: '2024 — 2026',
      company: 'Capitole Consulting',
      companySub: 'Vueling Airlines',
      description: {
        es: 'Aplicaciones de operaciones aeroportuarias y de RRHH en Angular 17–19. Arquitectura de componentes, CI/CD en Azure, revisión de código e incorporación de nuevos compañeros.',
        en: 'Airport operations and HR apps in Angular 17–19. Component architecture, Azure CI/CD, code review and onboarding new teammates.',
      },
    },
    {
      role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
      period: '2021 — 2024',
      company: 'Nisum',
      companySub: 'Banco BCI · Pegasi',
      description: {
        es: 'Micro-frontends bancarios y una plataforma clínica oncológica. Tiempo real con WebSockets y un BFF en NestJS para reducir llamadas al backend.',
        en: 'Banking micro-frontends and an oncology clinical platform. Real-time features with WebSockets and a NestJS BFF to cut backend calls.',
      },
    },
    {
      role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
      period: '2018 — 2020',
      company: 'Profile Software Services',
      companySub: 'Mutua Madrileña · CNP',
      description: {
        es: 'Flujos de seguros para clientes: cotización, siniestros y gestión de pólizas. Formularios largos y accesibles en un sector regulado.',
        en: 'Customer insurance journeys: quotes, claims and policy management. Long, accessible forms in a regulated sector.',
      },
    },
    {
      role: { es: 'Desarrollador full-stack', en: 'Full-stack developer' },
      period: '2017 — 2018',
      company: 'MyChoice2Pay',
      description: {
        es: 'Pasarela de pago que unifica Stripe, PayPal y otros proveedores en un mismo proceso de compra.',
        en: 'Payment gateway that unifies Stripe, PayPal and other providers in one checkout.',
      },
    },
    {
      role: { es: 'Desarrollador full-stack', en: 'Full-stack developer' },
      period: '2015 — 2017',
      company: 'Nodo',
      description: {
        es: 'CRM corporativo (SISEM) en Angular e Ionic y webs autoadministrables para clientes.',
        en: 'Enterprise CRM (SISEM) in Angular and Ionic, plus self-managed websites for clients.',
      },
    },
  ];

  readonly stack: { group: { es: string; en: string }; items: string[] }[] = [
    {
      group: { es: 'Frontend', en: 'Frontend' },
      items: ['Angular 17–19', 'TypeScript', 'Signals', 'RxJS', 'NgRx', 'Micro-frontends', 'Module Federation', 'Ionic'],
    },
    {
      group: { es: 'Backend y datos', en: 'Backend & data' },
      items: ['NestJS', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'WebSockets', 'Supabase'],
    },
    {
      group: { es: 'IA aplicada', en: 'Applied AI' },
      items: ['Claude / OpenAI APIs', 'RAG · pgvector', 'Hybrid retrieval', 'Evals', 'MCP', 'n8n'],
    },
    {
      group: { es: 'Forma de trabajar', en: 'Practice' },
      items: ['WCAG 2.1 AA', 'Jest', 'Azure CI/CD', 'Docker', 'OpenSpec + Claude Code'],
    },
  ];
}
