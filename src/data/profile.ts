/**
 * src/data/profile.ts
 *
 * Single source of truth for every public fact on the site (EN + ES).
 *
 * Rules for whoever edits or renders this file:
 *  - Never add facts, numbers, tools, dates or links that are not here.
 *  - An item with `todo` set must NOT be rendered until Diego resolves it.
 *  - Publication titles are proper names: never translate them.
 *  - `level: 'core'` = home page + CV. `level: 'extended'` = CV only.
 *  - Numbers carry a `source` note for traceability. Do not render `source`.
 */

export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export type Localized<T = string> = Record<Locale, T>;

export type LinkKind = 'paper' | 'code' | 'docs' | 'package' | 'site' | 'certificate' | 'profile';
export interface Link {
  kind: LinkKind;
  label: Localized;
  href: string;
}

export type Level = 'core' | 'extended';

export interface Bullet {
  text: Localized;
  level: Level;
}

export interface Role {
  id: string;
  kind: 'job' | 'research-stay' | 'internship';
  org: Localized;
  orgUrl?: string;
  unit?: Localized;
  title: Localized;
  location: Localized;
  /** 'YYYY-MM' */
  start: string;
  /** 'YYYY-MM'; undefined means "present" */
  end?: string;
  summary?: Localized;
  bullets: Bullet[];
  stack: string[];
  todo?: string;
}

export interface ResultFigure {
  value: Localized;
  label: Localized;
  source: string;
}

export type DiagramId = 'plazyqml' | 'slurm-power' | 'research-platform';

export interface Project {
  id: string;
  name: Localized;
  tagline: Localized;
  role: Localized;
  period: Localized;
  status: 'published' | 'in-progress' | 'completed';
  featured: boolean;
  problem: Localized;
  approach: Localized[];
  results: ResultFigure[];
  caveat?: Localized;
  stack: string[];
  links: Link[];
  diagram?: DiagramId;
  todo?: string;
}

export interface MinorProject {
  id: string;
  name: Localized;
  year?: string;
  level: Level;
  description: Localized;
  stack: string[];
  links: Link[];
}

export interface Publication {
  id: string;
  type: 'journal' | 'conference' | 'poster';
  /** Original title. Never translate. */
  title: string;
  /** Diego appears as "D. García-Vega"; render that name in bold. */
  authors: string;
  /** Set when `authors` is abbreviated: the total number of authors. */
  authorCount?: number;
  venue: string;
  year: number;
  firstAuthor: boolean;
  selected: boolean;
  language: 'en' | 'es';
  /** Diego's part in a co-authored paper. Rendered under the entry, in the page language. */
  contribution?: Localized;
  links: Link[];
  todo?: string;
}

export interface Honour {
  name: Localized;
  grade: string;
  taughtInEnglish: boolean;
}

export interface Degree {
  id: string;
  degree: Localized;
  institution: Localized;
  location: Localized;
  start: string;
  end: string;
  notes: Localized[];
  gpa?: { value: string; scale: string; showOn: 'cv-only' };
  honours?: Honour[];
  thesis?: {
    title: string;
    titleOriginal: string;
    grade: Localized;
    supervisors: string;
    year: number;
    note: Localized;
  };
}

export interface SkillGroup {
  id: string;
  label: Localized;
  items: string[];
  /** CV only. */
  extended?: string[];
  /** The items shown in Selected work or Experience. The home page lists them first. */
  proven: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  /** 'YYYY-MM' */
  date: string;
  level: Level;
  href?: string;
  /** CV only: the courses inside a specialization. */
  courses?: string[];
}

export interface Award {
  name: Localized;
  issuer: Localized;
  year?: number;
  todo?: string;
}

export interface Language {
  name: Localized;
  level: Localized;
  detail?: Localized;
}

/* -------------------------------------------------------------------------- */
/* Identity                                                                   */
/* -------------------------------------------------------------------------- */

export const person = {
  name: 'Diego García Vega',
  /** How Diego signs papers. Used to bold his name in author lists. */
  authorName: 'D. García-Vega',
  role: {
    en: 'AI Systems & HPC Engineer',
    es: 'Ingeniero de Sistemas de IA y HPC',
  } satisfies Localized,
  pitch: {
    en: 'I build the systems that make AI and scientific computing fast and reproducible: parallel CPU/GPU execution engines and the clusters, container platforms and virtualized GPU servers they run on.',
    es: 'Construyo los sistemas que hacen que la IA y la computación científica sean rápidas y reproducibles: motores de ejecución paralela CPU/GPU y los clústeres, plataformas de contenedores y servidores GPU virtualizados en los que se ejecutan.',
  } satisfies Localized,
  currentPosition: {
    en: 'AI & HPC engineer at CSIC, the Spanish National Research Council, in its Momentum digital-talent programme.',
    es: 'Ingeniero de IA y HPC en el CSIC (Consejo Superior de Investigaciones Científicas), en su programa de talento digital Momentum.',
  } satisfies Localized,
  location: {
    en: 'Asturias, Spain',
    es: 'Asturias, España',
  } satisfies Localized,
  /** CV only (standard CV field). Never shown on the home page, in metadata or in images. */
  nationality: {
    en: 'Spanish (EU)',
    es: 'Española (UE)',
  } satisfies Localized,
  /** Short proof points shown under the hero. Sentences, not big numbers. */
  credentials: [
    {
      en: 'A container platform built at CSIC and already replicated at a second CSIC institute.',
      es: 'Una plataforma de contenedores construida en el CSIC y ya replicada en un segundo instituto del CSIC.',
    },
    {
      en: 'First author in The Journal of Supercomputing (2025): a parallel CPU/GPU engine with under 0.5% overhead.',
      es: 'Primer autor en The Journal of Supercomputing (2025): un motor paralelo CPU/GPU con menos de un 0,5 % de sobrecarga.',
    },
    {
      en: 'Visiting researcher at CESGA in 2026: FinisTerrae III supercomputer and Qmio quantum computer.',
      es: 'Investigador visitante en el CESGA en 2026: supercomputador FinisTerrae III y ordenador cuántico Qmio.',
    },
  ] satisfies Localized[],
  /** The three-sentence profile at the top of the CV. */
  cvProfile: {
    en: 'AI Systems & HPC Engineer who builds the infrastructure under AI and scientific workloads: schedulers, clusters, container platforms and virtualized GPU servers. At CSIC, I am turning standalone research machines into shared services, including a container platform now running at two institutes. First author of pLazyQML (The Journal of Supercomputing, 2025), a CPU/GPU execution engine with under 0.5% overhead.',
    es: 'Ingeniero de Sistemas de IA y HPC que construye la infraestructura sobre la que se ejecutan las cargas de IA y científicas: planificadores, clústeres, plataformas de contenedores y servidores GPU virtualizados. En el CSIC convierto máquinas de investigación independientes en servicios compartidos, entre ellos una plataforma de contenedores que ya funciona en dos institutos. Primer autor de pLazyQML (The Journal of Supercomputing, 2025), un motor de ejecución CPU/GPU con menos de un 0,5 % de sobrecarga.',
  } satisfies Localized,
  /** Shown in the contact section. */
  openTo: {
    en: 'I am most interested in AI systems, MLOps, platform engineering and HPC/cloud infrastructure: making AI and scientific workloads run efficiently and reproducibly on real infrastructure. Happy to talk about roles and research collaborations in these areas.',
    es: 'Me interesa sobre todo la ingeniería de sistemas de IA, MLOps, ingeniería de plataformas e infraestructura HPC/cloud: que las cargas de IA y científicas se ejecuten de forma eficiente y reproducible sobre infraestructura real. Encantado de hablar de puestos y colaboraciones de investigación en estas áreas.',
  } satisfies Localized,
  links: {
    github: 'https://github.com/DiegoGarciaVega',
    linkedin: 'https://www.linkedin.com/in/diegogarciavega/',
    site: 'https://diegogarciavega.github.io/PortfolioDGV/',
    // TODO(diego): add ORCID / Google Scholar if you have them.
  },
};

/* -------------------------------------------------------------------------- */
/* Hero figure: the one memorable element of the page                         */
/* -------------------------------------------------------------------------- */

/**
 * Fig. 1 on the home page: the pLazyQML dispatcher, drawn as an architecture
 * diagram. Source: García-Vega et al., The Journal of Supercomputing 81:1254 (2025).
 */
export const heroFigure = {
  enabled: true,
  diagram: 'plazyqml' as DiagramId,
  title: {
    en: 'How pLazyQML schedules quantum-ML simulations across CPU cores and a GPU',
    es: 'Cómo reparte pLazyQML las simulaciones de QML entre los núcleos de CPU y la GPU',
  } satisfies Localized,
  caption: {
    en: 'A memory-aware dispatcher estimates RAM and VRAM per job and routes it to a CPU process pool or a GPU worker shared through NVIDIA MPS. Under 0.5% orchestration overhead and near-ideal parallel efficiency up to 16 cores on QSVM workloads.',
    es: 'Un planificador consciente de la memoria estima la RAM y la VRAM de cada trabajo y lo envía a un pool de procesos en CPU o a un worker de GPU compartido con NVIDIA MPS. Menos de un 0,5 % de sobrecarga de orquestación y eficiencia paralela casi ideal hasta 16 núcleos en cargas QSVM.',
  } satisfies Localized,
  source: 'J. Supercomput. 81:1254 (2025)',
};

/* -------------------------------------------------------------------------- */
/* Experience                                                                 */
/* -------------------------------------------------------------------------- */

export const experience: Role[] = [
  {
    id: 'csic',
    kind: 'job',
    org: {
      en: 'CSIC — Spanish National Research Council',
      es: 'CSIC — Consejo Superior de Investigaciones Científicas',
    },
    orgUrl: 'https://www.csic.es/',
    unit: {
      en: 'IPLA institute, Momentum CSIC programme (NextGenerationEU funds)',
      es: 'Instituto IPLA, Programa Momentum CSIC (fondos NextGenerationEU)',
    },
    title: {
      en: 'AI & HPC Engineer, Digital Transformation',
      es: 'Ingeniero de IA y HPC, Transformación Digital',
    },
    location: { en: 'Asturias, Spain', es: 'Asturias, España' },
    start: '2024-12',
    summary: {
      en: "Titulado Superior (graduate technical staff) in the Momentum programme, working on IPLA's digital transformation: research computing infrastructure, internal platforms and AI tooling for a CSIC research institute.",
      es: 'Titulado Superior del Programa Momentum, en la transformación digital del IPLA: infraestructura de computación científica, plataformas internas y herramientas de IA para un instituto del CSIC.',
    },
    bullets: [
      {
        level: 'core',
        text: {
          en: 'Built a reusable, declaratively defined container platform for self-hosted open-source services (Docker, TLS reverse proxy, versioned images, persistent volumes and a single self-service portal) on CSIC’s OpenNebula cloud; already replicated at a second CSIC institute (INCAR).',
          es: 'Construcción de una plataforma de contenedores reutilizable y definida de forma declarativa para servicios de código abierto autoalojados (Docker, proxy inverso con TLS, imágenes versionadas, volúmenes persistentes y un portal único de autoservicio) en la nube OpenNebula del CSIC; ya replicada en un segundo instituto del CSIC (INCAR).',
        },
      },
      {
        level: 'core',
        text: {
          en: 'Turned a single GPU workstation into a multi-user analysis platform with Proxmox VE: VM templates, PCIe GPU passthrough and switchable 1-, 2- and 3-user resource profiles managed through the Proxmox CLI/API.',
          es: 'Conversión de una estación de trabajo con GPU en una plataforma de análisis multiusuario con Proxmox VE: plantillas de VM, PCIe passthrough de la GPU y perfiles de recursos para 1, 2 o 3 usuarios gestionados con la CLI/API de Proxmox.',
        },
      },
      {
        level: 'core',
        text: {
          en: 'Shipped internal web apps as Docker images (Django, Gunicorn, PostgreSQL), including a seminar-attendance system in production and a chemical-inventory app with PubChem REST integration and role-based access; replaced a paid SaaS booking tool with a self-hosted LibreBooking instance.',
          es: 'Puesta en marcha de aplicaciones web internas empaquetadas como imágenes Docker (Django, Gunicorn, PostgreSQL), entre ellas un sistema de registro de seminarios en producción y una aplicación de inventario químico integrada con la API REST de PubChem y con control de acceso por roles; sustitución de una herramienta SaaS de pago por una instancia autoalojada de LibreBooking.',
        },
      },
      {
        level: 'core',
        text: {
          en: 'Designing a managed HPC service out of a research group’s standalone GPU servers: SLURM scheduling with per-job isolation, GPU allocation and fair-share accounting, shared NFS storage, unified identity and a single access point. Roll-out in progress; the EESSI software stack (CernVM-FS) and MPI/MKL tuning come next.',
          es: 'Diseño de un servicio HPC gestionado a partir de los servidores GPU independientes de un grupo de investigación: planificación con SLURM (aislamiento por trabajo, asignación de GPU y reparto equitativo), almacenamiento compartido NFS, identidad unificada y un único punto de acceso. Despliegue en curso; los siguientes pasos son la pila de software EESSI (CernVM-FS) y el ajuste de MPI/MKL.',
        },
      },
      {
        level: 'extended',
        text: {
          en: 'Replaced manual video annotation of lab experiments with a fine-tuned YOLOv11 detector plus homography mapping for automated tracking.',
          es: 'Sustitución de la anotación manual de vídeos de experimentos por un detector YOLOv11 ajustado y una transformación homográfica para el seguimiento automático.',
        },
      },
      {
        level: 'extended',
        text: {
          en: 'Applied statistics and explainable ML (sPLS-DA/DIABLO, SHAP, multivariate confidence regions) to multi-modal research data, including a 16-laboratory international study (INFOGEST) published in Food Research International (2026).',
          es: 'Aplicación de estadística y ML explicable (sPLS-DA/DIABLO, SHAP, regiones de confianza multivariantes) a datos de investigación multimodales, incluido un estudio internacional con 16 laboratorios (INFOGEST) publicado en Food Research International (2026).',
        },
      },
    ],
    stack: ['Python', 'SLURM', 'Linux', 'NFS', 'Docker', 'Proxmox VE', 'OpenNebula', 'Django', 'PostgreSQL', 'YOLO'],
  },
  {
    id: 'cesga',
    kind: 'research-stay',
    org: {
      en: 'CESGA — Galicia Supercomputing Centre',
      es: 'CESGA — Centro de Supercomputación de Galicia',
    },
    orgUrl: 'https://www.cesga.es/',
    title: {
      en: 'Visiting Researcher — HPC & Quantum Computing',
      es: 'Investigador visitante — HPC y computación cuántica',
    },
    location: { en: 'Santiago de Compostela, Spain', es: 'Santiago de Compostela, España' },
    start: '2026-09',
    end: '2026-11',
    summary: {
      en: 'Research stay from 15 September to 15 November 2026.',
      es: 'Estancia de investigación del 15 de septiembre al 15 de noviembre de 2026.',
    },
    bullets: [
      {
        level: 'core',
        text: {
          en: 'Ran quantum-kernel classifiers (QSVMs) on real quantum hardware: Qmio, CESGA’s 32-qubit superconducting quantum computer.',
          es: 'Ejecución de clasificadores de kernel cuántico (QSVM) en hardware cuántico real: Qmio, el ordenador cuántico superconductor de 32 cúbits del CESGA.',
        },
      },
      {
        level: 'core',
        text: {
          // TODO(diego): name the code you scaled (pLazyQML? your QSVM kernels?) if you want it on the page.
          en: 'Characterized quantum-ML simulation workloads on the FinisTerrae III supercomputer (Intel Ice Lake CPU and NVIDIA GPU nodes) with strong- and weak-scaling studies and roofline-model analysis, to separate compute-bound from memory-bound behaviour.',
          es: 'Caracterización de cargas de simulación de QML en el supercomputador FinisTerrae III (nodos CPU Intel Ice Lake y GPU NVIDIA) mediante estudios de escalabilidad fuerte y débil y análisis con el modelo roofline, para distinguir el comportamiento limitado por cómputo del limitado por memoria.',
        },
      },
    ],
    stack: ['FinisTerrae III', 'Qmio', 'Python', 'Strong & weak scaling', 'Roofline model'],
  },
  {
    id: 'upv',
    kind: 'research-stay',
    org: {
      en: 'Universitat Politècnica de València (UPV)',
      es: 'Universitat Politècnica de València (UPV)',
    },
    orgUrl: 'https://www.upv.es/',
    unit: {
      en: 'Parallel Architectures Group (GAP)',
      es: 'Grupo de Arquitecturas Paralelas (GAP)',
    },
    // "Visiting PhD Student" / "Doctorando visitante" only if Diego is enrolled in a PhD.
    title: { en: 'Visiting Researcher — HPC for AI', es: 'Investigador visitante — HPC para IA' },
    location: { en: 'Valencia, Spain', es: 'Valencia, España' },
    start: '2025-11',
    end: '2025-11',
    summary: {
      en: 'One-month research stay with Enrique S. Quintana-Ortí, November 2025.',
      es: 'Estancia de investigación de un mes con Enrique S. Quintana-Ortí, en noviembre de 2025.',
    },
    bullets: [
      {
        level: 'core',
        text: {
          en: 'Techniques to accelerate AI models such as transformers: high-performance matrix multiplication (GEMM) following GotoBLAS2, with operands packed to fit each cache level, micro-kernels and micro-optimizations.',
          es: 'Técnicas para acelerar modelos de IA como los transformers: producto de matrices (GEMM) de alto rendimiento con el enfoque de GotoBLAS2, empaquetado de los operandos con afinidad a cada nivel de caché, micro-kernels y microoptimizaciones.',
        },
      },
      {
        level: 'extended',
        text: {
          en: 'Attended master’s courses at UPV on these topics.',
          es: 'Asistencia a clases de máster de la UPV sobre estas materias.',
        },
      },
    ],
    stack: ['GEMM', 'GotoBLAS2', 'Cache-aware packing', 'Micro-kernels'],
  },
  {
    id: 'uniovi-qhpc',
    kind: 'job',
    org: {
      en: 'University of Oviedo — Quantum & High-Performance Computing group (QHPC)',
      es: 'Universidad de Oviedo — Grupo Quantum and High Performance Computing (QHPC)',
    },
    orgUrl: 'https://qhpc.uniovi.es/',
    title: { en: 'Researcher', es: 'Investigador' },
    location: { en: 'Gijón, Spain', es: 'Gijón, España' },
    start: '2024-03',
    end: '2024-12',
    bullets: [
      {
        level: 'core',
        text: {
          en: 'Created LazyQML, an open-source Python library on PyPI for benchmarking quantum-ML models on classical hardware: modular factory/interface architecture, GitHub Actions test pipeline, MkDocs documentation and versioned releases.',
          es: 'Creación de LazyQML, una biblioteca de Python de código abierto publicada en PyPI para comparar modelos de QML sobre hardware clásico: arquitectura modular basada en factorías e interfaces, pruebas en GitHub Actions, documentación con MkDocs y versiones publicadas.',
        },
      },
      {
        level: 'core',
        text: {
          en: 'Designed its parallel execution engine, pLazyQML: a resource-aware dispatcher that estimates RAM and VRAM per simulation and routes tasks to CPU process pools or a GPU worker (NVIDIA MPS), capping BLAS threads to avoid oversubscription. Under 0.5% orchestration overhead and near-ideal parallel efficiency up to 16 cores for QSVM workloads (The Journal of Supercomputing, 2025).',
          es: 'Diseño de su motor de ejecución paralela, pLazyQML: un planificador consciente de los recursos que estima la RAM y la VRAM de cada simulación y reparte las tareas entre pools de procesos en CPU y un worker de GPU (NVIDIA MPS), limitando los hilos de BLAS para evitar la sobresuscripción. Menos de un 0,5 % de sobrecarga de orquestación y eficiencia paralela casi ideal hasta 16 núcleos en cargas QSVM (The Journal of Supercomputing, 2025).',
        },
      },
      {
        level: 'core',
        text: {
          en: 'Applied classical and quantum ML (QSVMs, QNNs, quantum kernels) to audio-signal classification; first author of five publications, including IEEE MELECON 2024 and the Euro-Par 2024 workshops.',
          es: 'Aplicación de ML clásico y cuántico (QSVM, QNN, kernels cuánticos) a la clasificación de señales de audio; primer autor de cinco publicaciones, entre ellas IEEE MELECON 2024 y los workshops de Euro-Par 2024.',
        },
      },
    ],
    stack: ['Python', 'multiprocessing', 'PennyLane', 'PyTorch', 'scikit-learn', 'CUDA / NVIDIA MPS', 'GitHub Actions', 'PyPI'],
  },
  {
    id: 'itcl',
    kind: 'internship',
    org: { en: 'ITCL Technology Centre', es: 'ITCL Centro Tecnológico' },
    title: { en: 'Software Engineering Intern', es: 'Ingeniero informático en prácticas' },
    location: { en: 'TODO', es: 'TODO' },
    start: '2023-02',
    end: '2023-05',
    bullets: [],
    stack: [],
    todo: 'Diego: add location and one or two bullets (what you built, with which stack). Graded 10/10 as the degree internship.',
  },
];

/* -------------------------------------------------------------------------- */
/* Selected work                                                              */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: 'research-platform',
    name: { en: 'Research computing platform at CSIC', es: 'Plataforma de computación científica en el CSIC' },
    tagline: {
      en: 'From shared standalone machines to managed services: SLURM cluster, container platform and GPU virtualization',
      es: 'De máquinas compartidas sin gestión a servicios gestionados: clúster SLURM, plataforma de contenedores y virtualización de GPU',
    },
    role: { en: 'Design and implementation', es: 'Diseño e implantación' },
    period: { en: '2025 – ongoing', es: '2025 – en curso' },
    status: 'in-progress',
    featured: true,
    problem: {
      en: 'Researchers used a few powerful machines directly, competing for resources, running out of memory and installing software ad hoc, and depended on paid SaaS tools for everyday work.',
      es: 'El personal usaba directamente unas pocas máquinas potentes, compitiendo por los recursos, quedándose sin memoria e instalando software sin criterio común, y dependía de herramientas SaaS de pago para el trabajo diario.',
    },
    approach: [
      {
        en: 'HPC: SLURM with job isolation, GPU allocation and fair-share accounting over two 256 GiB GPU nodes (RTX 2080 Ti and RTX 3070), shared NFS storage and a Mellanox direct link; EESSI software stack planned. Roll-out in progress.',
        es: 'HPC: SLURM con aislamiento de trabajos, asignación de GPU y reparto equitativo sobre dos nodos GPU de 256 GiB (RTX 2080 Ti y RTX 3070), almacenamiento NFS compartido y un enlace directo Mellanox; pila EESSI prevista. Despliegue en curso.',
      },
      {
        en: 'Containers: declaratively defined Docker services behind a TLS reverse proxy, with a self-service portal; replicated at a second CSIC institute.',
        es: 'Contenedores: servicios Docker definidos de forma declarativa tras un proxy inverso con TLS y con un portal de autoservicio; replicados en un segundo instituto del CSIC.',
      },
      {
        en: 'Virtualization: Proxmox VE with PCIe GPU passthrough turns one 128 GB workstation into one to three isolated desktops on demand.',
        es: 'Virtualización: Proxmox VE con PCIe passthrough de la GPU convierte una estación de 128 GB en entre uno y tres escritorios aislados bajo demanda.',
      },
    ],
    results: [
      {
        value: { en: '2', es: '2' },
        label: { en: 'CSIC institutes running the container platform', es: 'institutos del CSIC usan la plataforma de contenedores' },
        source: 'Memoria Anual 2026, sección 4.2',
      },
      {
        value: { en: '1 → 3', es: '1 → 3' },
        label: { en: 'concurrent users on a single GPU workstation', es: 'usuarios simultáneos en una sola estación con GPU' },
        source: 'Memoria Anual 2025, sección 3.1.4',
      },
    ],
    stack: ['SLURM', 'NFS', 'Linux', 'Docker', 'Reverse proxy & TLS', 'OpenNebula', 'Proxmox VE', 'PCIe passthrough'],
    links: [],
    diagram: 'research-platform',
  },
  {
    id: 'plazyqml',
    name: { en: 'pLazyQML', es: 'pLazyQML' },
    tagline: {
      en: 'Memory-aware parallel engine that schedules quantum-ML simulations across CPU cores and a GPU',
      es: 'Motor de ejecución paralela consciente de la memoria que reparte simulaciones de QML entre núcleos de CPU y una GPU',
    },
    role: { en: 'Creator and first author', es: 'Creador y primer autor' },
    period: { en: '2024–2025', es: '2024–2025' },
    status: 'published',
    featured: true,
    problem: {
      en: 'Benchmarking quantum-ML models means simulating many combinations of models, embeddings, circuits and qubit counts whose memory needs grow exponentially with the number of qubits. Naive parallelism oversubscribes cores and runs out of RAM or VRAM.',
      es: 'Comparar modelos de QML exige simular muchas combinaciones de modelos, codificaciones, circuitos y número de cúbits, cuya memoria crece exponencialmente con los cúbits. Un paralelismo ingenuo sobresuscribe los núcleos y agota la RAM o la VRAM.',
    },
    approach: [
      {
        en: 'A task generator expands models × embeddings × ansätze × qubit counts × folds into independent jobs.',
        es: 'Un generador de tareas expande modelos × codificaciones × ansätze × número de cúbits × particiones en trabajos independientes.',
      },
      {
        en: 'A memory-aware dispatcher estimates RAM and VRAM per job and routes it to a CPU process pool or a GPU worker; jobs above a qubit threshold go to the GPU when VRAM allows.',
        es: 'Un planificador consciente de la memoria estima la RAM y la VRAM de cada trabajo y lo envía a un pool de procesos en CPU o a un worker de GPU; los trabajos por encima de un umbral de cúbits van a la GPU cuando la VRAM lo permite.',
      },
      {
        en: 'Three execution modes: embarrassingly parallel across cores, intra-model threading, and hybrid CPU + GPU with NVIDIA MPS for GPU sharing.',
        es: 'Tres modos de ejecución: paralelismo trivial entre núcleos, paralelismo dentro de cada modelo e híbrido CPU + GPU con NVIDIA MPS para compartir la GPU.',
      },
      {
        en: 'BLAS threads are capped per worker (threadpoolctl) to prevent oversubscription. A full benchmark takes two lines of user code.',
        es: 'Los hilos de BLAS se limitan por worker (threadpoolctl) para evitar la sobresuscripción. Un benchmark completo se lanza con dos líneas de código.',
      },
    ],
    results: [
      {
        value: { en: '< 0.5%', es: '< 0,5 %' },
        label: { en: 'orchestration overhead versus raw PennyLane', es: 'de sobrecarga de orquestación frente a PennyLane puro' },
        source: 'J. Supercomput. 81:1254 (2025)',
      },
      {
        value: { en: '≈ 1.0', es: '≈ 1,0' },
        label: { en: 'parallel efficiency for QSVMs up to 16 cores in most configurations', es: 'de eficiencia paralela en QSVM hasta 16 núcleos en la mayoría de configuraciones' },
        source: 'J. Supercomput. 81:1254 (2025)',
      },
      {
        value: { en: '18–20 qubits', es: '18–20 cúbits' },
        label: { en: 'where GPU execution overtakes CPU (about 16 with MPS)', es: 'a partir de los cuales la GPU supera a la CPU (unos 16 con MPS)' },
        source: 'J. Supercomput. 81:1254 (2025)',
      },
    ],
    stack: ['Python', 'multiprocessing', 'PennyLane', 'PyTorch', 'CUDA / NVIDIA MPS', 'psutil', 'threadpoolctl', 'GitHub Actions', 'PyPI', 'MkDocs'],
    links: [
      { kind: 'paper', label: { en: 'Paper (J. Supercomputing)', es: 'Artículo (J. Supercomputing)' }, href: 'https://doi.org/10.1007/s11227-025-07714-9' },
      { kind: 'code', label: { en: 'Code', es: 'Código' }, href: 'https://github.com/QHPC-SP-Research-Lab/LazyQML' },
      { kind: 'package', label: { en: 'PyPI package', es: 'Paquete PyPI' }, href: 'https://pypi.org/project/lazyqml/' },
      { kind: 'docs', label: { en: 'Documentation', es: 'Documentación' }, href: 'https://qhpc-sp-research-lab.github.io/LazyQML/' },
    ],
    diagram: 'plazyqml',
  },
  {
    id: 'energy-aware-cluster',
    name: { en: 'Energy-aware SLURM cluster', es: 'Clúster SLURM con ahorro de energía' },
    tagline: {
      en: 'BSc thesis: load forecasting drives when cluster nodes power down, inside the SLURM scheduler',
      es: 'Trabajo Fin de Grado: la predicción de carga decide cuándo se apagan los nodos de un clúster, integrada en SLURM',
    },
    role: { en: 'Author (BSc thesis, 10/10 with Honours)', es: 'Autor (TFG, 10/10 con Matrícula de Honor)' },
    period: { en: '2023', es: '2023' },
    status: 'completed',
    featured: true,
    problem: {
      en: 'A university teaching cluster saved energy by powering idle nodes down, but its fuzzy-genetic controller was loosely coupled to the Sun Grid Engine scheduler: nodes got stuck in unusable states and the model was hard to retrain.',
      es: 'Un clúster docente de la universidad ahorraba energía apagando nodos inactivos, pero su controlador genético-difuso estaba débilmente acoplado al planificador Sun Grid Engine: los nodos se quedaban bloqueados en estados inutilizables y el modelo era difícil de reentrenar.',
    },
    approach: [
      {
        en: 'Moved the design to SLURM and hooked the decision model into its power-saving plugin: after 300 s idle, the suspend program asks a load forecaster whether to power the node down; the resume program brings it back on demand.',
        es: 'Migración del diseño a SLURM con el modelo de decisión integrado en su plugin de ahorro de energía: tras 300 s de inactividad, el programa de suspensión consulta a un predictor de carga si debe apagar el nodo, y el de reanudación lo enciende bajo demanda.',
      },
      {
        en: 'Built the dataset from two academic years of scheduler accounting logs, resampled to 5-minute occupancy per queue (Xeon, Core i3 and GPU nodes) with rolling context and horizon windows.',
        es: 'Construcción del conjunto de datos a partir de dos cursos de registros de contabilidad del planificador, remuestreados a ocupación cada 5 minutos por cola (nodos Xeon, Core i3 y GPU) con ventanas deslizantes de contexto y horizonte.',
      },
      {
        en: 'Benchmarked SVR, Random Forest, XGBoost, LSTM and a symbolic "load as language" model (Word2Vec + LSTM) with repeated 10-fold cross-validation and a held-out following year. The symbolic model underperformed, so the LSTM was selected.',
        es: 'Comparación de SVR, Random Forest, XGBoost, LSTM y un modelo simbólico de «la carga como lenguaje» (Word2Vec + LSTM) con validación cruzada de 10 particiones repetida y el curso siguiente como validación. El modelo simbólico rindió peor, así que se eligió la LSTM.',
      },
    ],
    results: [
      {
        value: { en: '0.028–0.044', es: '0,028–0,044' },
        label: { en: 'LSTM forecast RMSE on normalized occupancy in cross-validation, 5–12× below a mean-predictor baseline', es: 'de RMSE de la LSTM sobre la ocupación normalizada en validación cruzada, entre 5 y 12 veces menos que una referencia que predice la media' },
        source: 'TFG, tabla 6.1',
      },
      {
        value: { en: '7 of 9', es: '7 de 9' },
        label: { en: 'queue/window configurations where the LSTM had the lowest error on the unseen following year', es: 'configuraciones de cola y ventana en las que la LSTM tuvo el menor error en el curso siguiente, no visto' },
        source: 'TFG, tabla 6.9',
      },
      {
        value: { en: '10/10', es: '10/10' },
        label: { en: 'grade with Honours; written and defended in English', es: 'con Matrícula de Honor; redactado y defendido en inglés' },
        source: 'Certificado académico',
      },
    ],
    stack: ['SLURM', 'Linux', 'Python', 'scikit-learn', 'XGBoost', 'LSTM', 'Word2Vec', 'Azure VM'],
    links: [
      // TODO(diego): link the thesis if it is in the University of Oviedo repository (RUO).
    ],
    diagram: 'slurm-power',
  },
];

export const minorProjects: MinorProject[] = [
  {
    id: 'breakout-dqn',
    name: { en: 'Atari Breakout — Deep Q-Learning', es: 'Atari Breakout — Deep Q-Learning' },
    year: '2022',
    level: 'core',
    description: {
      en: 'Reinforcement-learning agent trained on GPU, with an OpenCV vision layer that decouples the agent from the emulator and pinned configurations for reproducible runs.',
      es: 'Agente de aprendizaje por refuerzo entrenado en GPU, con una capa de visión en OpenCV que lo desacopla del emulador y configuraciones fijadas para ejecuciones reproducibles.',
    },
    stack: ['Python', 'PyTorch', 'OpenCV'],
    links: [{ kind: 'code', label: { en: 'Code', es: 'Código' }, href: 'https://github.com/uo275724/inteligencia-negocio-breakout' }],
  },
  {
    id: 'advent-of-code',
    name: { en: 'Advent of Code 2024', es: 'Advent of Code 2024' },
    year: '2024',
    level: 'core',
    description: {
      en: 'Algorithmic puzzles in Python, including shortest-path search (Dijkstra, A*) with animated visualizations.',
      es: 'Retos algorítmicos en Python, incluida la búsqueda de caminos mínimos (Dijkstra, A*) con visualizaciones animadas.',
    },
    stack: ['Python'],
    links: [{ kind: 'code', label: { en: 'Code', es: 'Código' }, href: 'https://github.com/DiegoGarciaVega/AdventOfCode2024' }],
  },
  {
    id: 'portfolio',
    name: { en: 'This site', es: 'Esta web' },
    year: '2026',
    level: 'core',
    description: {
      en: 'Bilingual Astro site generated from one typed content file, with type-checking, link and Lighthouse checks on every pull request and automatic deployment to GitHub Pages.',
      es: 'Web bilingüe en Astro generada a partir de un único fichero de contenido tipado, con comprobación de tipos, enlaces y Lighthouse en cada pull request y despliegue automático en GitHub Pages.',
    },
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    links: [{ kind: 'code', label: { en: 'Code', es: 'Código' }, href: 'https://github.com/DiegoGarciaVega/PortfolioDGV' }],
  },
  {
    id: 'asthma-detection',
    name: { en: 'Asthma Detection App', es: 'Asthma Detection App' },
    // TODO(diego): year.
    level: 'extended',
    description: {
      en: 'Application that detects respiratory patterns associated with asthma from audio signals, with an accessible interface and visual severity indicators.',
      es: 'Aplicación para la detección de patrones respiratorios asociados al asma a partir de señales de audio, con interfaz accesible e indicadores visuales de gravedad.',
    },
    stack: ['Python', 'Streamlit'],
    links: [{ kind: 'site', label: { en: 'Open the app', es: 'Abrir la app' }, href: 'https://qhpc.uniovi.es/asma/' }],
  },
];

/* -------------------------------------------------------------------------- */
/* Publications                                                               */
/* -------------------------------------------------------------------------- */

export const publications: Publication[] = [
  {
    id: 'plazyqml-jsupercomput-2025',
    type: 'journal',
    title: 'pLazyQML: a parallel package for efficient execution of QML models on classical computers',
    authors: 'D. García-Vega, F. Plou-Llorente, A. Leal-Castaño, E. F. Combarro, J. Ranilla',
    venue: 'The Journal of Supercomputing 81, 1254',
    year: 2025,
    firstAuthor: true,
    selected: true,
    language: 'en',
    links: [{ kind: 'paper', label: { en: 'DOI', es: 'DOI' }, href: 'https://doi.org/10.1007/s11227-025-07714-9' }],
  },
  {
    id: 'lazyqml-europar-2024',
    type: 'conference',
    title: 'LazyQML: A Python Library to Benchmark Quantum Machine Learning Models',
    authors: 'D. García-Vega, F. Plou Llorente, A. Leal Castaño, E. F. Combarro, J. Ranilla',
    venue: 'Euro-Par 2024: Parallel Processing Workshops, Madrid. LNCS 15385, pp. 52–63, Springer (2025)',
    year: 2024,
    firstAuthor: true,
    selected: true,
    language: 'en',
    links: [{ kind: 'paper', label: { en: 'DOI', es: 'DOI' }, href: 'https://doi.org/10.1007/978-3-031-90200-0_5' }],
  },
  {
    id: 'melecon-2024',
    type: 'conference',
    title: 'Exploring Hybrid Quantum-Classical Machine Learning for Respiratory Sound Analysis',
    authors: 'D. García-Vega, S. González-Castillo, F. D. González-Martínez, J. García-Martínez, E. F. Combarro, F. J. Cañadas-Quesada, J. Ranilla',
    venue: '22nd IEEE Mediterranean Electrotechnical Conference (MELECON 2024), Porto',
    year: 2024,
    firstAuthor: true,
    selected: true,
    language: 'en',
    links: [{ kind: 'paper', label: { en: 'IEEE Xplore', es: 'IEEE Xplore' }, href: 'https://ieeexplore.ieee.org/document/10608509' }],
  },
  {
    id: 'sarteco-2024',
    type: 'conference',
    title: 'Algunos experimentos en la detección de enfermedades respiratorias con procesamiento de señales sonoras y quantum machine learning',
    authors: 'D. García-Vega, S. González-Castillo, E. F. Combarro, J. Ranilla',
    venue: 'XXXIV Jornadas de Paralelismo (SARTECO 2024), A Coruña',
    year: 2024,
    firstAuthor: true,
    selected: false,
    language: 'es',
    links: [],
  },
  {
    id: 'alama-2024',
    type: 'conference',
    title: 'Avances en la clasificación de señales biomédicas con kernels cuánticos y otras técnicas de quantum machine learning',
    authors: 'D. García-Vega, S. González-Castillo, E. F. Combarro, J. Ranilla',
    venue: '8.º Encuentro ALAMA (Álgebra Lineal, Análisis Matricial y Aplicaciones), Gijón',
    year: 2024,
    firstAuthor: true,
    selected: false,
    language: 'es',
    links: [{ kind: 'paper', label: { en: 'Book of abstracts, p. 80', es: 'Libro de resúmenes, p. 80' }, href: 'https://www.unioviedo.es/alama2024/wp-content/uploads/2024/06/ALAMA2024_Abstracts-book.pdf' }],
  },
  {
    id: 'hqcnn-cmmse-2024',
    type: 'poster',
    title: 'Hierarchical QCNNs and parameter optimization through bioinspired algorithms',
    authors: 'F. Plou Llorente, D. García-Vega, A. Leal Castaño, A. A. Salvador Navarro, E. F. Combarro, R. Cortina',
    venue: '24th International Conference on Computational and Mathematical Methods in Science and Engineering (CMMSE 2024), Cádiz',
    year: 2024,
    firstAuthor: false,
    selected: false,
    language: 'en',
    links: [],
  },
  {
    id: 'qml-sound-workshop-2024',
    type: 'poster',
    title: 'Application of Quantum Machine Learning for Detection of Adventitious Respiratory Sounds',
    authors: 'F. Plou Llorente, D. García-Vega, A. Leal Castaño, F. D. González Martínez, F. J. Cañadas-Quesada, J. Ranilla',
    venue: '1st International Workshop on Sound Signal Processing Applications, Cádiz',
    year: 2024,
    firstAuthor: false,
    selected: false,
    language: 'en',
    links: [],
  },
  {
    id: 'infogest-foodres-2026',
    type: 'journal',
    title: 'Consensus Caco-2/HT29-MTX Co-Culture intestinal model for food research: An INFOGEST interlaboratory study',
    authors: 'B. Miralles, L. Giblin, A. Sepúlveda-González, …, D. García-Vega, …, P. Ruas-Madiedo, M. A. Faria',
    authorCount: 44,
    venue: 'Food Research International 248, 121346',
    year: 2026,
    firstAuthor: false,
    selected: false,
    language: 'en',
    contribution: {
      en: 'Machine-learning analysis of the data from the 16 participating laboratories and the 95% confidence region (section 2.11.2, figures 2–4 and supplementary material).',
      es: 'Análisis con machine learning de los datos de los 16 laboratorios participantes y región de confianza del 95 % (sección 2.11.2, figuras 2–4 y material suplementario).',
    },
    links: [{ kind: 'paper', label: { en: 'DOI', es: 'DOI' }, href: 'https://doi.org/10.1016/j.foodres.2026.121346' }],
  },
];

/* -------------------------------------------------------------------------- */
/* Education                                                                  */
/* -------------------------------------------------------------------------- */

export const honoursExplainer: Localized = {
  en: 'Matrícula de Honor is the highest distinction in the Spanish university system: a top grade (9–10) plus a special mention, limited by law to at most 5% of the students in each course.',
  es: 'La Matrícula de Honor es la máxima calificación del sistema universitario español: un sobresaliente con mención especial, limitado por ley a un máximo del 5 % de los matriculados en cada asignatura.',
};

export const education: Degree[] = [
  {
    id: 'msc-ai',
    degree: {
      en: 'MSc in Artificial Intelligence Research',
      es: 'Máster Universitario en Investigación en Inteligencia Artificial',
    },
    institution: {
      en: 'Universidad Internacional Menéndez Pelayo (UIMP)',
      es: 'Universidad Internacional Menéndez Pelayo (UIMP)',
    },
    location: { en: 'Spain', es: 'España' },
    start: '2023-10',
    end: '2024-09',
    gpa: { value: '8.33', scale: '10', showOn: 'cv-only' },
    notes: [
      {
        en: 'Completed while working as a researcher in the QHPC group.',
        es: 'Cursado mientras trabajaba como investigador en el grupo QHPC.',
      },
    ],
  },
  {
    id: 'bsc-informatics',
    degree: {
      en: 'BSc in Informatics Engineering (Information Technology), English-taught bilingual track',
      es: 'Grado en Ingeniería Informática en Tecnologías de la Información, itinerario bilingüe en inglés',
    },
    institution: { en: 'University of Oviedo', es: 'Universidad de Oviedo' },
    location: { en: 'Gijón, Spain', es: 'Gijón, España' },
    start: '2019-09',
    end: '2023-07',
    notes: [
      {
        en: '240 ECTS. 10 Honours, concentrated in systems, infrastructure and software deployment.',
        es: '240 ECTS. 10 Matrículas de Honor, concentradas en sistemas, infraestructura y despliegue de software.',
      },
    ],
    gpa: { value: '7.91', scale: '10', showOn: 'cv-only' },
    honours: [
      { name: { en: 'Systems Administration', es: 'Administración de Sistemas' }, grade: '9.5', taughtInEnglish: false },
      { name: { en: 'Systems Configuration and Evaluation', es: 'Configuración y Evaluación de Sistemas' }, grade: '9.2', taughtInEnglish: false },
      { name: { en: 'Informatics Infrastructure', es: 'Infraestructura Informática' }, grade: '9.5', taughtInEnglish: true },
      { name: { en: 'Networks Engineering', es: 'Ingeniería de Redes' }, grade: '9.4', taughtInEnglish: false },
      { name: { en: 'Software Testing and Deployment', es: 'Pruebas y Despliegue de Software' }, grade: '9.2', taughtInEnglish: false },
      { name: { en: 'Services Engineering', es: 'Ingeniería de Servicios' }, grade: '9.0', taughtInEnglish: false },
      { name: { en: 'Software Engineering', es: 'Ingeniería del Software' }, grade: '9.2', taughtInEnglish: false },
      { name: { en: 'Information Systems', es: 'Sistemas de Información' }, grade: '9.5', taughtInEnglish: true },
      { name: { en: 'Business Intelligence', es: 'Inteligencia de Negocio' }, grade: '10.0', taughtInEnglish: false },
      { name: { en: 'Final Degree Project', es: 'Trabajo Fin de Grado' }, grade: '10.0', taughtInEnglish: true },
    ],
    thesis: {
      title: 'Improving the Energy Efficiency of computing clusters based on load prediction using Artificial Intelligence techniques',
      titleOriginal: 'Mejora de la Eficiencia Energética de Clústeres de Computación basada en la Predicción de la Carga mediante técnicas de Inteligencia Artificial',
      grade: { en: '10/10 with Honours', es: '10/10, Matrícula de Honor' },
      supervisors: 'J. Ranilla Pastor, N. Costa Cortez',
      year: 2023,
      note: { en: 'Written and defended in English.', es: 'Redactado y defendido en inglés.' },
    },
  },
];

/* -------------------------------------------------------------------------- */
/* Skills (only what Diego can defend in a technical interview)               */
/* -------------------------------------------------------------------------- */

export const skills: SkillGroup[] = [
  {
    id: 'hpc',
    label: { en: 'HPC & performance', es: 'HPC y rendimiento' },
    items: ['SLURM', 'OpenMP', 'MPI', 'CUDA', 'NVIDIA MPS', 'Python multiprocessing', 'Strong & weak scaling', 'Roofline model', 'Linux'],
    proven: ['SLURM', 'CUDA', 'NVIDIA MPS', 'Python multiprocessing', 'Strong & weak scaling', 'Roofline model', 'Linux'],
  },
  {
    id: 'infra',
    label: { en: 'Infrastructure & DevOps', es: 'Infraestructura y DevOps' },
    items: ['Docker', 'Docker Compose', 'Reverse proxy & TLS', 'Proxmox VE', 'OpenNebula', 'NFS', 'GitHub Actions', 'CI/CD', 'PyPI packaging'],
    extended: ['Git'],
    proven: ['Docker', 'Reverse proxy & TLS', 'Proxmox VE', 'OpenNebula', 'NFS', 'GitHub Actions', 'PyPI packaging'],
  },
  {
    id: 'ai',
    label: { en: 'AI & ML', es: 'IA y ML' },
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'PennyLane (quantum ML)', 'LangGraph', 'LangChain', 'Ollama (local LLMs)', 'RAG (Chroma)', 'YOLO', 'OpenCV', 'SHAP'],
    extended: ['myQLM', 'Amazon Bedrock', 'Streamlit'],
    proven: ['PyTorch', 'PennyLane (quantum ML)', 'scikit-learn', 'XGBoost', 'YOLO', 'SHAP'],
  },
  {
    id: 'languages-data',
    label: { en: 'Languages & data', es: 'Lenguajes y datos' },
    items: ['Python', 'C++17', 'Bash', 'SQL', 'R', 'TypeScript', 'pandas', 'NumPy', 'SciPy', 'PostgreSQL', 'Django'],
    extended: ['JavaScript', 'Matplotlib', 'Seaborn', 'Astro', 'Tailwind CSS'],
    proven: ['Python', 'Django', 'PostgreSQL'],
  },
];

/* -------------------------------------------------------------------------- */
/* Certifications                                                             */
/* -------------------------------------------------------------------------- */

export const certifications: Certification[] = [
  { name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', date: '2026-07', level: 'core', href: 'https://learn.deeplearning.ai/certificates/52ccaf15-c8ba-4035-95b8-a04038414d23', courses: ['Neural Networks and Deep Learning', 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization', 'Structuring Machine Learning Projects', 'Convolutional Neural Networks', 'Sequence Models'] },
  { name: 'Mathematics for Machine Learning and Data Science Specialization', issuer: 'DeepLearning.AI', date: '2026-04', level: 'core', href: 'https://learn.deeplearning.ai/certificates/a719fa71-f8f4-47d2-993a-9ef894c38170', courses: ['Linear Algebra', 'Calculus', 'Probability & Statistics for Machine Learning and Data Science'] },
  { name: 'Generative AI Essentials on AWS', issuer: 'Amazon Web Services', date: '2026-05', level: 'core' },
  { name: 'Statistical Learning with Python (verified)', issuer: 'Stanford Online (edX)', date: '2026-02', level: 'core', href: 'https://courses.edx.org/certificates/83cdf8e7a21c45349c7eaeff735aa7ba' },
  { name: "CS50's Introduction to Artificial Intelligence with Python (verified)", issuer: 'HarvardX (edX)', date: '2025-07', level: 'core', href: 'https://courses.edx.org/certificates/cccac8c5812649f3a883691c258a5d67' },
  { name: 'Getting Started with Deep Learning', issuer: 'NVIDIA Deep Learning Institute', date: '2022-06', level: 'core', href: 'https://learn.nvidia.com/certificates?id=8d08afaac49f48fe94295c4309d7fea3' },
  { name: 'Introduction to LangChain - Python', issuer: 'LangChain Academy', date: '2026-11', level: 'extended', href: 'https://academy.langchain.com/certificates/degkxiqzyy' },
  { name: 'LangChain for LLM Application Development', issuer: 'DeepLearning.AI', date: '2026-10', level: 'extended', href: 'https://www.deeplearning.ai/accomplishments/960429b6-55ac-4a9a-a916-7f8059636b5d' },
  { name: 'Data Analytics Foundations', issuer: 'DeepLearning.AI', date: '2026-08', level: 'extended', href: 'https://learn.deeplearning.ai/certificates/93b8e472-bcdd-4b63-a15e-6db8de635248' },
  { name: 'AI Agents in LangGraph', issuer: 'DeepLearning.AI', date: '2026-06', level: 'extended', href: 'https://learn.deeplearning.ai/accomplishments/568d5f9a-db4b-4edb-ac64-88b738f18a42' },
  { name: 'Advanced Retrieval for AI with Chroma', issuer: 'DeepLearning.AI', date: '2026-06', level: 'extended', href: 'https://learn.deeplearning.ai/accomplishments/2a86ebff-b721-44fe-837e-2c53895b44a2' },
  { name: 'Claude Code: A Highly Agentic Coding Assistant', issuer: 'DeepLearning.AI', date: '2026-06', level: 'extended', href: 'https://learn.deeplearning.ai/accomplishments/8806b063-ecae-44c3-9b4b-2e3ee941082c' },
  { name: 'Agentic AI for Scientific Research (Amazon Bedrock and Kiro)', issuer: 'Amazon Web Services', date: '2026-06', level: 'extended' },
  { name: 'myQLM basic course — Quantum Computing Day in Asturias', issuer: 'Eviden', date: '2025-02', level: 'extended' },
  { name: 'Machine Learning with Python', issuer: 'freeCodeCamp', date: '2025-01', level: 'extended', href: 'https://www.freecodecamp.org/certification/DiegoGV/machine-learning-with-python-v7' },
  { name: 'Scientific Computing with Python', issuer: 'freeCodeCamp', date: '2025-01', level: 'extended', href: 'https://www.freecodecamp.org/certification/DiegoGV/scientific-computing-with-python-v7' },
  { name: 'Data Analysis with Python', issuer: 'freeCodeCamp', date: '2023-08', level: 'extended', href: 'https://www.freecodecamp.org/certification/DiegoGV/data-analysis-with-python-v7' },
  { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', date: '2023-08', level: 'extended', href: 'https://www.freecodecamp.org/certification/DiegoGV/javascript-algorithms-and-data-structures' },
  { name: 'Intro to Deep Learning', issuer: 'Kaggle Learn', date: '2025-01', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/intro-to-deep-learning' },
  { name: 'Feature Engineering', issuer: 'Kaggle Learn', date: '2024-07', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/feature-engineering' },
  { name: 'Intermediate Machine Learning', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/intermediate-machine-learning' },
  { name: 'Data Visualization', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/data-visualization' },
  { name: 'Python', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/python' },
  { name: 'Pandas', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/pandas' },
  { name: 'Intro to Programming', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/intro-to-programming' },
  { name: 'Intro to Machine Learning', issuer: 'Kaggle Learn', date: '2023-09', level: 'extended', href: 'https://www.kaggle.com/learn/certification/diegogarcavega/intro-to-machine-learning' },
  { name: 'Escuela de Verano AIHUB 2025', issuer: 'CSIC', date: '2025-07', level: 'extended' },
  { name: 'Programación de microcontroladores STM32', issuer: 'CSIC', date: '2025-06', level: 'extended' },
  { name: 'La IA generativa como aliada en el trabajo', issuer: 'CSIC', date: '2025-05', level: 'extended' },
  { name: 'Toma de decisiones y explotación de datos con Business Intelligence (BI)', issuer: 'CSIC', date: '2025-04', level: 'extended' },
  { name: 'El portfolio como instrumento de aprendizaje y desarrollo profesional', issuer: 'CSIC', date: '2025-04', level: 'extended' },
  // TODO(diego): Harnessing Generative AI in Academic Writing (Springer Nature) needs its date.
];

/* -------------------------------------------------------------------------- */
/* Awards                                                                     */
/* -------------------------------------------------------------------------- */

export const awards: Award[] = [
  {
    name: { en: 'Best Presentation Award, Merkle Datathon (6th edition)', es: 'Premio a la mejor presentación, Merkle Datathon (VI edición)' },
    issuer: { en: 'Merkle España', es: 'Merkle España' },
    year: 2025,
  },
  {
    name: { en: '2nd place, team category (Arduino), 8th Computer Engineering Olympiad', es: '2.º puesto por equipos (Arduino), VIII Olimpiada de Ingeniería Informática' },
    issuer: { en: 'University of Oviedo', es: 'Universidad de Oviedo' },
    year: 2019,
  },
  {
    name: { en: 'European Astro Pi Challenge 2018, Mission Space Lab: experiment run aboard the ISS', es: 'European Astro Pi Challenge 2018, Mission Space Lab: experimento ejecutado en la ISS' },
    issuer: { en: 'ESA and Raspberry Pi Foundation', es: 'ESA y Raspberry Pi Foundation' },
    year: 2018,
  },
];

/* -------------------------------------------------------------------------- */
/* Languages                                                                  */
/* -------------------------------------------------------------------------- */

export const languages: Language[] = [
  { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
  {
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'C1 — Cambridge C1 Advanced (2026)', es: 'C1 — Cambridge C1 Advanced (2026)' },
    detail: {
      en: 'Overall score 195, Speaking 210. English-taught degree track; thesis and conference talks in English.',
      es: 'Puntuación global 195, Speaking 210. Grado en itinerario bilingüe; TFG y ponencias internacionales en inglés.',
    },
  },
  { name: { en: 'German', es: 'Alemán' }, level: { en: 'Beginner, learning', es: 'Nivel inicial, aprendiendo' } },
];
