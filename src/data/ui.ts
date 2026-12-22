/**
 * src/data/ui.ts
 *
 * Interface strings (EN + ES). Content facts live in profile.ts; this file only
 * holds labels, headings, metadata and microcopy. Sentence case everywhere.
 */
import type { Locale } from './profile';

const en = {
  'meta.home.title': 'Diego García Vega — AI Systems & HPC Engineer',
  'meta.home.description':
    'AI Systems & HPC Engineer at CSIC: ML infrastructure, MLOps, HPC and platform engineering. GPU clusters, container platforms and parallel CPU/GPU engines.',
  'meta.cv.title': 'Diego García Vega — CV · AI Systems & HPC Engineer',
  'meta.cv.description':
    'CV of Diego García Vega, AI Systems & HPC Engineer at CSIC: ML infrastructure, HPC clusters, container platforms and parallel CPU/GPU engines, with publications and certifications.',
  'meta.404.title': 'Page not found — Diego García Vega',
  'meta.404.description': 'This page does not exist. Go to the home page or open the CV of Diego García Vega.',

  'a11y.skip': 'Skip to content',
  'a11y.mainNav': 'Main navigation',
  'a11y.theme': 'Colour theme',
  'a11y.openMenu': 'Open menu',
  'a11y.closeMenu': 'Close menu',
  'a11y.externalLink': 'opens in a new tab',

  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.system': 'System',

  'lang.switch': 'Español',

  'nav.experience': 'Experience',
  'nav.work': 'Projects',
  'nav.notes': 'Field notes',
  'nav.education': 'Education',
  'nav.toolbox': 'Toolbox',
  'nav.publications': 'Publications',
  'nav.certifications': 'Certifications',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.cv': 'CV',

  'hero.github': 'GitHub',
  'hero.linkedin': 'LinkedIn',

  'section.work': 'Selected work',
  'section.moreWork': 'Other projects',
  'section.experience': 'Experience',
  'section.honours': 'Honours',
  'section.languages': 'Languages',
  'section.awards': 'Awards',

  'project.results': 'Results',
  'project.stack': 'Stack',
  'project.status.published': 'Published',
  'project.status.in-progress': 'In progress',
  'project.status.completed': 'Completed',

  'role.present': 'present',
  'role.kind.research-stay': 'Research stay',

  'pub.journal': 'Journal article',
  'pub.conference': 'Conference paper',
  'pub.poster': 'Poster',
  'pub.firstAuthor': 'First author',
  'pub.inSpanish': 'In Spanish',
  'pub.authorCount': 'authors',

  'edu.gpa': 'GPA',
  'edu.thesis': 'Thesis',
  'edu.supervisors': 'Supervisors',
  'edu.taughtInEnglish': 'Taught in English',

  'filter.all': 'All',
  'filter.type': 'Filter by type',
  'filter.issuer': 'Filter by issuer',

  'cv.print': 'Print or save as PDF',
  'cv.version': 'CV version',
  'cv.full': 'Full · 4 pages',
  'cv.short': '2 pages',
  'cv.backHome': 'Back to the portfolio',
  'cv.nationality': 'Nationality',
  'cv.profile': 'Profile',
  'cv.education': 'Education',
  'cv.projects': 'Selected projects',
  'cv.publications': 'Publications and scientific contributions',
  'cv.skills': 'Technical skills',

  'footer.rights': 'All rights reserved.',
  'footer.alsoHere': 'Also on this page',
  'footer.source': 'Source code on GitHub',
  'footer.builtWith': 'Built with Astro and deployed with GitHub Actions.',
  'footer.momentum': 'Momentum learning log (in Spanish)',

  '404.heading': 'This page does not exist',
  '404.body': 'The address may have changed during the redesign. Go to the home page or open the CV.',
  '404.home': 'Go to the home page',
  '404.cv': 'Open the CV',
} as const;

export type UIKey = keyof typeof en;

/** Typed as Record<UIKey, string>, so a missing or extra key fails the type-check. */
const es: Record<UIKey, string> = {
  'meta.home.title': 'Diego García Vega — Ingeniero de Sistemas de IA y HPC',
  'meta.home.description':
    'Ingeniero de Sistemas de IA y HPC en el CSIC: infraestructura de ML, MLOps, HPC e ingeniería de plataformas. Clústeres GPU, plataformas de contenedores y motores paralelos CPU/GPU.',
  'meta.cv.title': 'Diego García Vega — CV · Ingeniero de Sistemas de IA y HPC',
  'meta.cv.description':
    'Currículum de Diego García Vega, ingeniero de sistemas de IA y HPC en el CSIC: infraestructura de ML, clústeres HPC, plataformas de contenedores y motores paralelos CPU/GPU, con publicaciones y certificaciones.',
  'meta.404.title': 'Página no encontrada — Diego García Vega',
  'meta.404.description': 'Esta página no existe. Ve a la página de inicio o abre el CV de Diego García Vega.',

  'a11y.skip': 'Saltar al contenido',
  'a11y.mainNav': 'Navegación principal',
  'a11y.theme': 'Tema de color',
  'a11y.openMenu': 'Abrir el menú',
  'a11y.closeMenu': 'Cerrar el menú',
  'a11y.externalLink': 'se abre en una pestaña nueva',

  'theme.light': 'Claro',
  'theme.dark': 'Oscuro',
  'theme.system': 'Sistema',

  'lang.switch': 'English',

  'nav.experience': 'Experiencia',
  'nav.work': 'Proyectos',
  'nav.notes': 'Notas',
  'nav.education': 'Formación',
  'nav.toolbox': 'Herramientas',
  'nav.publications': 'Publicaciones',
  'nav.certifications': 'Certificaciones',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',
  'nav.cv': 'CV',

  'hero.github': 'GitHub',
  'hero.linkedin': 'LinkedIn',

  'section.work': 'Proyectos destacados',
  'section.moreWork': 'Otros proyectos',
  'section.experience': 'Experiencia',
  'section.honours': 'Matrículas de Honor',
  'section.languages': 'Idiomas',
  'section.awards': 'Premios',

  'project.results': 'Resultados',
  'project.stack': 'Tecnologías',
  'project.status.published': 'Publicado',
  'project.status.in-progress': 'En curso',
  'project.status.completed': 'Terminado',

  'role.present': 'actualidad',
  'role.kind.research-stay': 'Estancia de investigación',

  'pub.journal': 'Artículo de revista',
  'pub.conference': 'Artículo de congreso',
  'pub.poster': 'Póster',
  'pub.firstAuthor': 'Primer autor',
  'pub.inSpanish': 'En español',
  'pub.authorCount': 'autores',

  'edu.gpa': 'Nota media',
  'edu.thesis': 'Trabajo Fin de Grado',
  'edu.supervisors': 'Tutores',
  'edu.taughtInEnglish': 'Impartida en inglés',

  'filter.all': 'Todas',
  'filter.type': 'Filtrar por tipo',
  'filter.issuer': 'Filtrar por entidad',

  'cv.print': 'Imprimir o guardar como PDF',
  'cv.version': 'Versión del CV',
  'cv.full': 'Completo · 4 páginas',
  'cv.short': '2 páginas',
  'cv.backHome': 'Volver al portfolio',
  'cv.nationality': 'Nacionalidad',
  'cv.profile': 'Perfil',
  'cv.education': 'Formación académica',
  'cv.projects': 'Proyectos destacados',
  'cv.publications': 'Publicaciones y contribuciones científicas',
  'cv.skills': 'Competencias técnicas',

  'footer.rights': 'Todos los derechos reservados.',
  'footer.alsoHere': 'También en esta página',
  'footer.source': 'Código fuente en GitHub',
  'footer.builtWith': 'Hecho con Astro y desplegado con GitHub Actions.',
  'footer.momentum': 'Portfolio formativo Momentum',

  '404.heading': 'Esta página no existe',
  '404.body': 'Es posible que la dirección haya cambiado con el rediseño. Ve a la página de inicio o abre el CV.',
  '404.home': 'Ir a la página de inicio',
  '404.cv': 'Abrir el CV',
};

export const ui: Record<Locale, Record<UIKey, string>> = { en, es };

/** Momentum learning-log hub (Spanish only, required by the programme). */
export const momentumHub = {
  title: 'Portfolio formativo — Programa Momentum CSIC',
  intro:
    'Evidencias de aprendizaje y reflexiones asociadas al Plan de Formación del Programa Momentum CSIC: proyectos, contribuciones científicas y certificaciones.',
  sections: [
    { slug: 'proyectos', label: 'Proyectos y evidencias de aprendizaje' },
    { slug: 'contribuciones', label: 'Contribuciones científicas y reflexiones' },
    { slug: 'certificados', label: 'Certificados y reflexiones' },
  ],
  reflection: 'Reflexión de Aprendizaje 💡',
  evidence: 'Evidencias de Aprendizaje 💡',
  hours: 'horas',
  viewCertificate: 'Ver el certificado',
  media: {
    lazyqml: 'Logotipo de LazyQML, biblioteca de quantum machine learning',
    asthma: 'Interfaz de la aplicación: carga de audios, botón de detección y semáforo de gravedad',
    advent: 'Vídeo: búsqueda del camino menos costoso en un laberinto, dibujada paso a paso en la terminal',
    breakout: 'Vídeo: el agente entrenado jugando a Breakout',
    posterSounds: 'Póster «Application of Quantum Machine Learning for Detection of Adventitious Respiratory Sounds»',
    posterQcnn: 'Póster «Hierarchical QCNNs and Parameter Optimization using Bioinspired Algorithms»',
  },
} as const;
