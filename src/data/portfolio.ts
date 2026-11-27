export const site = {
  name: "Dylan Gómez",
  fullName: "Dylan Ezequiel Gómez",
  firstName: "Dylan",
  lastName: "Gómez",
  role: "Desarrollador Full Stack",
  tagline: "Convierto procesos en sistemas.",
  location: "Buenos Aires",
  timezone: "America/Argentina/Buenos_Aires",
  domain: "dylangomez.online",
  website: "https://www.dylangomez.online",
  github: "https://github.com/DylanGomez09",
  linkedin: "https://www.linkedin.com/in/dylangomez09/",
  availability: "Disponible para proyectos",
  email: "gomezdylan354@gmail.com",
  photo: "/images/about-1200.webp",
  photoSrcset: "/images/about-600.webp 600w, /images/about-1200.webp 1200w",
  photoSizes: "(min-width: 820px) 40vw, 100vw",
  avatar: "/images/avatar.jpg",
} as const;

export const navLinks = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Servicios", href: "/servicios/" },
] as const;

export const hero = {
  index: "00",
  label: "Inicio",
  description:
    "Construyo web, móvil y backend para ordenar la operación de un negocio. Acordamos alcance y costo antes de escribir código.",
};

export const about = {
  paragraphs: [
    "Soy Dylan Gómez. Construyo software para ordenar la operación de un negocio, sobre todo en web y móvil.",
    "Trabajo con React, TypeScript y Node.js. Defino el alcance con quien me contrata y entrego por etapas, con algo usable en cada iteración.",
    "Cuando la IA aporta valor, la integro con validación y control humano. Lo que construyo se documenta y se sostiene.",
  ],
  tags: [
    "Desarrollo web",
    "Desarrollo móvil",
    "Backend",
    "Inteligencia artificial",
  ],
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Astro",
      "Vite",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    label: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "Python",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "JWT",
    ],
  },
  {
    label: "Cloud",
    items: ["AWS", "Azure"],
  },
  {
    label: "IA",
    items: ["Claude", "Gemini API"],
  },
  {
    label: "DevOps y herramientas",
    items: ["Docker", "Linux", "Git", "GitHub", "Figma"],
  },
];

export type Category = "SaaS" | "Web" | "Móvil" | "IA";

export type Project = {
  slug: string;
  title: string;
  categories: Category[];
  kind: string;
  featured?: boolean;
  client?: boolean;
  description: string;
  tech: string[];
  demo?: string;
  code?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const projectFilters: Array<"Todos" | Category> = [
  "Todos",
  "SaaS",
  "Web",
  "Móvil",
  "IA",
];

export const projects: Project[] = [
  {
    slug: "barra",
    title: "BARRA",
    categories: ["SaaS"],
    kind: "SaaS",
    featured: true,
    description:
      "SaaS para gimnasios: CRM de clientes, cobranza y rutinas, más app móvil con QR y renovación self-service.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Expo"],
    demo: "https://www.barrafit.online/",
    image: {
      src: "/images/projects/barra.webp",
      alt: "Vista pública del sitio de BARRA, software para gimnasios",
      width: 1125,
      height: 750,
    },
  },
  {
    slug: "travio-ai",
    title: "TRAVIO AI",
    categories: ["Web", "IA"],
    kind: "App web · IA",
    description: "Itinerarios de viaje generados con Gemini, según presupuesto e intereses.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gemini API"],
    demo: "https://travio-ai-app.vercel.app/es",
    image: {
      src: "/images/projects/travio.webp",
      alt: "Portada de Travio AI, generador de itinerarios de viaje",
      width: 1125,
      height: 750,
    },
  },
  {
    slug: "yf-portfolio",
    title: "YF Portfolio",
    categories: ["Web"],
    kind: "Landing page",
    description: "Sitio personal para una fotógrafa profesional.",
    tech: ["Astro", "Tailwind CSS"],
    demo: "https://yfuentealba.vercel.app/",
    image: {
      src: "/images/projects/yf.webp",
      alt: "Portafolio fotográfico de Yésica Fuentealba",
      width: 1125,
      height: 750,
    },
  },
  {
    slug: "almacen-preciso",
    title: "Almacén Preciso",
    categories: ["Móvil"],
    kind: "App móvil",
    description:
      "Inventario con alertas de faltantes, aprobación del dueño, roles por equipo y notificaciones push.",
    tech: ["React Native", "TypeScript", "Node.js", "Express", "Expo", "JWT"],
    code: "https://github.com/DylanGomez09/AlmacenPreciso",
  },
  {
    slug: "sia-tec",
    title: "SIA-TEC",
    categories: ["IA", "Web"],
    kind: "Proyecto escolar · IA",
    description:
      "Automatización de turnos en centros de salud con IA, app y blog. Destacado por El Diario Sur.",
    tech: ["Python", "MySQL", "IA", "Astro", "Tailwind CSS"],
    code: "https://github.com/DylanGomez09/SIATEC-App",
  },
];

export type Mention = {
  outlet: string;
  kind: string;
  description: string;
  href: string;
};

export const mentions: Mention[] = [
  {
    outlet: "El Diario Sur",
    kind: "Prensa",
    description: "Destacó SIA-TEC por optimizar la atención en guardias médicas.",
    href: "https://www.eldiariosur.com/san-vicente/2026/4/29/alumnos-de-la-tecnica-de-san-vicente-desarrollaron-un-programa-para-acelerar-la-atencion-en-los-caps-79546.html",
  },
  {
    outlet: "CoreByte",
    kind: "Colaboración",
    description:
      "Arquitectura frontend de una app escolar: administración docente e inscripción de alumnos.",
    href: "https://www.corebyte.com.ar/#colaboradores",
  },
];

export type ProcessStep = {
  phase: string;
  title: string;
  description: string;
  output: string;
};

export const processSteps: ProcessStep[] = [
  {
    phase: "Descubrimiento",
    title: "Entender el negocio",
    description: "Cómo trabajás hoy, quién usa el sistema y dónde se pierde tiempo.",
    output: "Mapa del proceso",
  },
  {
    phase: "Definición",
    title: "Acordar el alcance",
    description: "Qué entra, qué espera y cuánto cuesta. Todo por escrito.",
    output: "Propuesta y prioridades",
  },
  {
    phase: "Diseño",
    title: "Prototipar la solución",
    description: "Flujos y pantallas navegables antes de escribir código.",
    output: "Prototipo navegable",
  },
  {
    phase: "Construcción",
    title: "Construir por iteraciones",
    description: "Entregas cortas con demos que podés probar y corregir.",
    output: "Demo funcional",
  },
  {
    phase: "Validación",
    title: "Probar antes de publicar",
    description: "Flujos completos, permisos, rendimiento y accesibilidad.",
    output: "Checklist de QA",
  },
  {
    phase: "Despliegue",
    title: "Publicar y acompañar",
    description: "Producción, documentación y soporte para lo que venga.",
    output: "Sistema en producción",
  },
];
