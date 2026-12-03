export const CONTACT_CONFIG = {
  email: "vorticaconsultora@gmail.com",
  whatsappDisplay: "+56 9 2761 8423",
  whatsappUrl:
    "https://wa.me/56927618423?text=Hola%20V%C3%B3rtica%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20consultor%C3%ADa",
} as const;

export const NAV_LINKS = [
  { label: "El Ecosistema", href: "#ecosistema" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Casos", href: "#casos" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ABOUT_CONTENT = {
  intro:
    "Vórtica Consultora Estratégica ayuda a empresas y emprendimientos a crecer ordenando su estrategia, su marca y su sistema de ventas como un solo conjunto.",
  promise:
    "Nuestra promesa: entendemos tu negocio, encontramos dónde pierdes clientes y lo resolvemos de punta a punta.",
  details:
    "Trabajamos en seis áreas conectadas, desde la consultoría y la identidad de marca hasta el marketing digital, la producción de contenido, los sitios web y la automatización comercial. Cada proyecto parte con una sesión de diagnóstico gratuita y se contrata por plan mensual o por proyecto cerrado.",
  principles: [
    {
      title: "Misión",
      text: "Ayudar a empresas y emprendimientos a crecer con orden, uniendo estrategia, marca, marketing y tecnología en una sola solución, para que dejen de perder clientes en el camino y vendan de forma predecible.",
    },
    {
      title: "Visión",
      text: "Ser la consultora de referencia para pymes y emprendimientos de habla hispana que quieren crecer con método: reconocida por diagnósticos claros, resultados medibles y relaciones de largo plazo.",
    },
    {
      title: "Propósito",
      text: "Que ningún negocio con buenas ideas se quede atrás por falta de estructura, y que cada cliente entienda qué se hace, por qué y con qué resultado.",
    },
  ],
} as const;

export const IMPACT_METRICS = [
  { value: "+120", label: "Marcas asesoradas" },
  { value: "+38%", label: "Crecimiento promedio en ventas" },
  { value: "4", label: "Regiones de Chile atendidas" },
  { value: "98%", label: "Clientes que renuevan" },
] as const;

export const ECOSYSTEM_ASSETS = [
  {
    index: "01",
    title: "Dashboard de KPIs en tiempo real",
    description:
      "Acceso exclusivo a un tablero analítico con los indicadores comerciales y de pauta que mueven tu negocio, actualizado minuto a minuto para decidir con datos.",
  },
  {
    index: "02",
    title: "Manual de marca industrial completo",
    description:
      "Identidad, sistema visual, tipografías, usos normativos y tono de voz documentados en un compendio listo para escalar tu marca en todos los canales.",
  },
  {
    index: "03",
    title: "Arquitectura de embudos automatizada",
    description:
      "Toda la ingeniería de captación y seguimiento documentada y conectada a tu CRM para que ningún prospecto interesado se enfríe en el camino.",
  },
] as const;

export const SERVICES = [
  {
    code: "01 / ASESORÍA CORPORATIVA",
    title: "Consultoría estratégica & procesos",
    summary:
      "Auditamos tu arquitectura comercial, eliminamos fugas de conversión y trazamos hojas de ruta claras para un escalamiento sostenido.",
    deliverables: [
      "Auditoría de modelo de negocios",
      "Ingeniería y rediseño de procesos comerciales",
      "Mentoría ejecutiva y dirección de proyectos",
    ],
  },
  {
    code: "02 / BRANDING PREMIUM",
    title: "Diseño de identidad & desarrollo de marca",
    summary:
      "Construimos identidades sólidas y memorables que generan autoridad inmediata. No diseñamos piezas sueltas: creamos un sistema visual inconfundible.",
    deliverables: [
      "Logotipos y sistemas visuales normativos",
      "Arquitectura de marca y manuales corporativos",
      "Naming, tono de voz y packaging disruptivo",
    ],
  },
  {
    code: "03 / PERFORMANCE MARKETING",
    title: "Marketing digital de alta conversión",
    summary:
      "Campañas de generación de demanda y captación de leads que ponen tu propuesta de valor frente a los decisores correctos.",
    deliverables: [
      "Paid Media en Meta, Google y LinkedIn",
      "Estrategias avanzadas de Inbound Marketing",
      "Optimización continua del retorno de inversión (ROI)",
    ],
  },
  {
    code: "04 / CREACIÓN & CONTENIDO",
    title: "Social media & producción audiovisual",
    summary:
      "Posicionamos tu marca en canales digitales con dirección de arte consistente y piezas de alto impacto que construyen comunidad real.",
    deliverables: [
      "Dirección de arte y grillas estratégicas",
      "Producción de microformatos (Reels y TikToks)",
      "Monitoreo de reputación digital y engagement",
    ],
  },
  {
    code: "05 / TECNOLOGÍA CRO",
    title: "Auditoría de conversión & sitios web",
    summary:
      "Diseñamos plataformas y landing pages rápidas con enfoque UI/UX de estándar internacional, pensadas para convertir visitas en ventas.",
    deliverables: [
      "Diseño de experiencia de usuario (UI/UX)",
      "Desarrollo responsivo, optimizado y veloz",
      "Análisis de fricción y embudos digitales",
    ],
  },
  {
    code: "06 / AUTOMATIZACIÓN",
    title: "CRM, embudos & automatizaciones",
    summary:
      "Estructuramos ecosistemas tecnológicos que conectan tus bases de datos con flujos de seguimiento automático y medición en vivo.",
    deliverables: [
      "Integración de HubSpot, ActiveCampaign o Zoho",
      "Secuencias de email marketing automatizado",
      "Tableros analíticos comerciales en tiempo real",
    ],
  },
] as const;

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Diagnóstico e inmersión",
    description:
      "Auditamos tus métricas históricas, competidores clave y procesos internos para entender la raíz del desafío antes de proponer nada.",
  },
  {
    step: "02",
    title: "Estrategia y arquitectura",
    description:
      "Co-creamos la hoja de ruta de branding, marketing y ventas con entregables definidos, cronogramas y responsables directos.",
  },
  {
    step: "03",
    title: "Implementación activa",
    description:
      "Desplegamos identidad, sitio web, campañas de pauta y automatizaciones junto a tu equipo con checkpoints semanales.",
  },
  {
    step: "04",
    title: "Escalamiento y optimización",
    description:
      "Leemos la data real, potenciamos los canales de mayor retorno y dejamos tu sistema comercial operando con autonomía.",
  },
] as const;

export const CASE_STUDIES = [
  {
    sector: "Retail de indumentaria",
    outcome: "+45% en ventas online",
    quote:
      "En cuatro meses reordenaron por completo nuestra identidad de marca y la estrategia de pauta. Las ventas online subieron un 45% y por primera vez sentimos que el marketing tenía un plan claro detrás.",
    author: "Macarena Rojas",
    role: "Gerenta General",
  },
  {
    sector: "Startup de logística",
    outcome: "Procesos comerciales en orden",
    quote:
      "El equipo de Vórtica nos ayudó a ordenar procesos internos que llevaban años desordenados. La metodología de cuatro etapas se sintió profesional de principio a fin, con entregables claros cada semana.",
    author: "Javier Torres",
    role: "Fundador",
  },
  {
    sector: "Pyme de servicios",
    outcome: "Salto inmediato de credibilidad",
    quote:
      "Necesitábamos una identidad visual seria para competir con marcas más grandes. El manual de marca y el sitio web que entregaron nos dieron un salto de credibilidad inmediato frente a nuestros clientes.",
    author: "Camila Valdés",
    role: "Directora de Marketing",
  },
] as const;

export const FAQS = [
  {
    question: "¿Qué tipo de empresas pueden trabajar con Vórtica?",
    answer:
      "Trabajamos con pymes, startups y empresas en expansión de cualquier industria que necesiten ordenar su estrategia comercial, renovar su identidad de marca o escalar su presencia digital. Diseñamos cada plan según tu etapa de crecimiento.",
  },
  {
    question: "¿Cuánto tiempo toma ver resultados?",
    answer:
      "Depende del servicio. En branding e identidad, los primeros entregables están listos entre 2 y 4 semanas. En marketing digital y performance, las primeras métricas relevantes se observan entre las semanas 3 y 6 de campaña activa, optimizando continuamente con datos reales.",
  },
  {
    question: "¿Cómo funciona el proceso de pago y los contratos?",
    answer:
      "Operamos con planes mensuales o por proyecto cerrado según la naturaleza del desafío. Cada acuerdo se formaliza con un contrato claro que detalla entregables, plazos y condiciones, sin letra chica ni cobros ocultos.",
  },
  {
    question: "¿Dónde están ubicados y trabajan con empresas fuera de Concepción?",
    answer:
      "Nuestra sede está en Concepción, Chile, pero acompañamos empresas en distintas regiones del país. Trabajamos por videollamada con seguimiento semanal y también realizamos viajes y visitas presenciales cuando el proyecto lo requiere.",
  },
  {
    question: "Mi empresa ya tiene una marca definida, ¿igual pueden ayudarme?",
    answer:
      "Por supuesto. Muchos clientes llegan con una marca consolidada y necesitan una auditoría comercial, un refresh visual o potenciar su arquitectura de marketing y CRM sin partir desde cero.",
  },
  {
    question: "¿Qué necesito para empezar a trabajar con Vórtica?",
    answer:
      "Solo completar el formulario de contacto con tus objetivos actuales. Nuestro equipo agenda una primera sesión de diagnóstico sin costo para entender tu negocio y proponerte un plan a medida.",
  },
] as const;

export const SERVICE_OPTIONS = [
  "Consultoría estratégica & procesos",
  "Identidad & desarrollo de marca",
  "Marketing digital de alta conversión",
  "Social media & producción audiovisual",
  "Auditoría de conversión & sitios web",
  "CRM, embudos & automatizaciones",
  "No lo tengo claro, quiero un diagnóstico",
] as const;

/** Dirección pública del sitio (URL canónica, metadatos y mapa del sitio). */
export const SITE_URL = "https://somosvortica.cl";

// BASE_URL es "/" en producción normal y "/Vortica-LandingPage/" en la versión de muestra (GitHub Pages).
export const LOGO_SRC = `${import.meta.env.BASE_URL}vortica-logo.png`;

/** Versión de muestra estática (GitHub Pages): sin servidor, el formulario no envía. */
export const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === "true";
