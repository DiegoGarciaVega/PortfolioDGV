/**
 * src/data/story.ts
 *
 * The home page tells the facts of profile.ts in a shorter, first-person voice.
 * Every statement here restates something from profile.ts, plain arithmetic, or
 * Diego's own "Sobre mí" text from the first version of the site.
 */
import type { Localized } from './profile';

export const hero = {
  greeting: { en: "I'm Diego García Vega", es: 'Soy Diego García Vega' },
  headline: {
    en: 'I build the infrastructure that makes AI and scientific computing fast and reproducible.',
    es: 'Construyo la infraestructura que hace que la IA y la computación científica sean rápidas y reproducibles.',
  },
  /** Follows the job title. */
  lead: {
    en: "at CSIC, the Spanish National Research Council, in Asturias, Spain. I turn a research institute's standalone machines into shared services: a SLURM cluster, a container platform that a second institute already runs, and GPU desktops on demand.",
    es: 'en el CSIC, el Consejo Superior de Investigaciones Científicas, en Asturias, España. Convierto las máquinas sueltas de un instituto de investigación en servicios compartidos: un clúster SLURM, una plataforma de contenedores que ya usa un segundo instituto y escritorios con GPU bajo demanda.',
  },
  cluster: {
    en: 'This background is a small simulated cluster: move the pointer or tap to send it jobs.',
    es: 'Este fondo es un pequeño clúster simulado: mueve el puntero o toca para enviarle trabajos.',
  },
  running: { en: 'running', es: 'en marcha' },
  waiting: { en: 'waiting', es: 'en espera' },
  finished: { en: 'finished', es: 'terminados' },
  pause: { en: 'Pause the animation', es: 'Pausar la animación' },
  play: { en: 'Play the animation', es: 'Reproducir la animación' },
} satisfies Record<string, Localized>;

export const work = {
  intro: {
    en: 'Three systems I designed, and what measuring them showed.',
    es: 'Tres sistemas que he diseñado y lo que se aprende al medirlos.',
  },
  problem: { en: 'The problem', es: 'El problema' },
  idea: { en: 'The idea', es: 'La idea' },
  details: { en: 'How it works', es: 'Cómo funciona' },
} satisfies Record<string, Localized>;

export const plazyqml = {
  problem: {
    en: 'Comparing quantum-ML models means simulating many combinations of models, circuits and qubit counts. Launch them all at once and the machine runs out of memory.',
    es: 'Comparar modelos de QML exige simular muchas combinaciones de modelos, circuitos y número de cúbits. Si se lanzan todas a la vez, la máquina se queda sin memoria.',
  },
  idea: {
    en: 'Estimate the memory of every job before it starts. Then keep every CPU core busy and send the largest circuits to the GPU.',
    es: 'Estimar la memoria de cada trabajo antes de que empiece. Después, mantener ocupados todos los núcleos y enviar los circuitos más grandes a la GPU.',
  },
  figure: {
    en: 'Each block is one simulation on one core. Change the number of cores or switch the GPU off and watch the queue.',
    es: 'Cada bloque es una simulación en un núcleo. Cambia el número de núcleos o apaga la GPU y observa la cola.',
  },
  simulated: { en: 'Illustrative simulation, not measured data.', es: 'Simulación ilustrativa, no son datos medidos.' },
  cores: { en: 'CPU cores', es: 'Núcleos de CPU' },
  gpu: { en: 'GPU worker', es: 'Worker de GPU' },
  core: { en: 'core', es: 'núcleo' },
  qubits: { en: 'qubits', es: 'cúbits' },
  overhead: { en: 'The bright sliver is the overhead, drawn to scale.', es: 'La línea brillante es la sobrecarga, dibujada a escala.' },
  efficiency: { en: 'Sixteen cores do close to sixteen times the work of one.', es: 'Dieciséis núcleos hacen casi dieciséis veces el trabajo de uno.' },
  crossover: { en: 'To the right of the band, the GPU wins.', es: 'A la derecha de la franja, gana la GPU.' },
} satisfies Record<string, Localized>;

export const energy = {
  problem: {
    en: 'A university teaching cluster saved energy by switching idle nodes off, but its controller left nodes stuck and was hard to retrain.',
    es: 'Un clúster docente de la universidad ahorraba energía apagando los nodos inactivos, pero su controlador los dejaba bloqueados y era difícil de reentrenar.',
  },
  idea: {
    en: 'Build the decision into the SLURM scheduler. When a node has been idle for 300 seconds, ask a load forecaster whether anyone is about to need it.',
    es: 'Integrar la decisión en el planificador SLURM. Cuando un nodo lleva 300 segundos inactivo, preguntar a un predictor de carga si alguien está a punto de necesitarlo.',
  },
  figure: {
    en: 'A simulated day on eight nodes, in 5-minute steps. Illustrative: the forecaster here is always right.',
    es: 'Un día simulado en ocho nodos, en pasos de 5 minutos. Ilustrativo: aquí el predictor siempre acierta.',
  },
  policy: { en: 'Power policy', es: 'Política de energía' },
  always: { en: 'Always on', es: 'Encendidos' },
  timer: { en: 'Idle timer', es: 'Temporizador' },
  forecast: { en: 'Forecast', es: 'Predicción' },
  alwaysNote: { en: 'Every node waits all day, working or not.', es: 'Todos los nodos esperan todo el día, trabajen o no.' },
  timerNote: {
    en: 'Nodes switch off after 5 idle minutes, then start again shortly after, when work returns.',
    es: 'Los nodos se apagan tras 5 minutos inactivos y vuelven a arrancar poco después, cuando llega más trabajo.',
  },
  forecastNote: { en: 'Short gaps stay on. Only the long ones become savings.', es: 'Las pausas cortas siguen encendidas. Solo las largas se convierten en ahorro.' },
  starts: { en: 'node starts in this simulated day', es: 'arranques de nodos en este día simulado' },
  busy: { en: 'Running jobs', es: 'Con trabajos' },
  idle: { en: 'On, with no work', es: 'Encendido, sin trabajo' },
  off: { en: 'Off', es: 'Apagado' },
  baseline: { en: 'Predicting the mean', es: 'Predecir la media' },
  lstm: { en: 'LSTM', es: 'LSTM' },
  error: { en: 'Forecast error, to scale: 5 to 12 times lower than the baseline.', es: 'Error de predicción, a escala: entre 5 y 12 veces menor que la referencia.' },
} satisfies Record<string, Localized>;

export const platform = {
  problem: {
    en: 'Researchers shared a few powerful machines directly: they competed for them, ran out of memory and depended on paid tools.',
    es: 'El personal compartía directamente unas pocas máquinas potentes: competía por ellas, se quedaba sin memoria y dependía de herramientas de pago.',
  },
  idea: {
    en: 'Turn machines into services. People ask for a job, an application or a desktop, and the platform finds the hardware.',
    es: 'Convertir las máquinas en servicios. Cada persona pide un trabajo, una aplicación o un escritorio, y la plataforma busca el hardware.',
  },
  layer: { en: 'Layer of the platform', es: 'Capa de la plataforma' },
  hpc: { en: 'Cluster', es: 'Clúster' },
  containers: { en: 'Containers', es: 'Contenedores' },
  virtualization: { en: 'Desktops', es: 'Escritorios' },
  users: { en: 'People on the same GPU workstation', es: 'Personas en la misma estación con GPU' },
  scene: {
    en: 'Drawing of the platform: two linked GPU nodes, two stacks of containers and a desk where one workstation feeds up to three screens.',
    es: 'Dibujo de la plataforma: dos nodos GPU conectados, dos pilas de contenedores y una mesa en la que una estación alimenta hasta tres pantallas.',
  },
} satisfies Record<string, Localized>;

export const notes = {
  title: { en: 'Field notes', es: 'Notas de campo' },
  intro: {
    en: 'Three ideas behind the work, made to be seen and played with.',
    es: 'Tres ideas detrás del trabajo, para verlas y jugar con ellas.',
  },
  memory: {
    title: { en: 'Every extra qubit doubles the memory', es: 'Cada cúbit más duplica la memoria' },
    body: {
      en: 'An exact simulation stores 2ⁿ complex numbers of 16 bytes each. At 30 qubits it fills a 16 GiB laptop. At 34, a 256 GiB GPU node like the two I manage.',
      es: 'Una simulación exacta guarda 2ⁿ números complejos de 16 bytes. Con 30 cúbits llena un portátil de 16 GiB. Con 34, un nodo GPU de 256 GiB como los dos que gestiono.',
    },
    label: { en: 'Number of qubits', es: 'Número de cúbits' },
    fits: { en: 'Fits in a 16 GiB laptop', es: 'Cabe en un portátil de 16 GiB' },
    node: { en: 'Needs a 256 GiB node', es: 'Necesita un nodo de 256 GiB' },
    beyond: { en: 'Beyond a single node', es: 'No cabe en un solo nodo' },
  },
  roofline: {
    title: { en: 'Find the limit before optimizing', es: 'Buscar el límite antes de optimizar' },
    body: {
      en: 'The roofline model shows whether a program waits for memory or for arithmetic. I used it on the FinisTerrae III supercomputer to tell them apart.',
      es: 'El modelo roofline muestra si un programa espera a la memoria o al cálculo. Lo usé en el supercomputador FinisTerrae III para distinguir ambos casos.',
    },
    label: { en: 'Operations per byte read', es: 'Operaciones por byte leído' },
    memory: { en: 'Limited by memory', es: 'Limitado por la memoria' },
    compute: { en: 'Limited by compute', es: 'Limitado por el cálculo' },
    speed: { en: 'Speed', es: 'Velocidad' },
    schematic: { en: 'Schematic, logarithmic axes', es: 'Esquema con ejes logarítmicos' },
  },
  cache: {
    title: { en: 'Work in pieces that fit the cache', es: 'Trabajar en piezas que quepan en la caché' },
    body: {
      en: 'Multiplying matrices in blocks sized for each cache level keeps the processor fed. I studied this approach, GotoBLAS2, at UPV to accelerate transformers.',
      es: 'Multiplicar matrices en bloques del tamaño de cada nivel de caché mantiene alimentado al procesador. Estudié este enfoque, GotoBLAS2, en la UPV para acelerar transformers.',
    },
    rows: { en: 'Row by row', es: 'Fila a fila' },
    blocks: { en: 'Block by block', es: 'Bloque a bloque' },
  },
} as const;

export const journey = {
  experienceIntro: {
    en: 'What I have built, starting with the current role.',
    es: 'Lo que he construido, empezando por el puesto actual.',
  },
  educationTitle: { en: 'Education and background', es: 'Formación y trayectoria' },
  educationIntro: {
    en: 'From an experiment on the Space Station to a supercomputer.',
    es: 'De un experimento en la Estación Espacial a un supercomputador.',
  },
  details: { en: 'Details', es: 'Detalles' },
  /** Keyed by the id of the role or degree in profile.ts. */
  text: {
    csic: {
      en: "I turn a research institute's standalone machines into shared services: a SLURM cluster, a container platform that a second institute already runs, and GPU desktops on demand. I also build AI tools and apply explainable ML to research data.",
      es: 'Convierto las máquinas sueltas de un instituto de investigación en servicios compartidos: un clúster SLURM, una plataforma de contenedores que ya usa un segundo instituto y escritorios con GPU bajo demanda. También desarrollo herramientas de IA y aplico ML explicable a datos de investigación.',
    },
    cesga: {
      en: 'Two months with a supercomputer and a quantum computer. I ran quantum-kernel classifiers on Qmio, a 32-qubit machine, and studied how quantum-ML simulations scale on FinisTerrae III.',
      es: 'Dos meses con un supercomputador y un ordenador cuántico. Ejecuté clasificadores de kernel cuántico en Qmio, una máquina de 32 cúbits, y estudié cómo escalan las simulaciones de QML en FinisTerrae III.',
    },
    upv: {
      en: 'One month on making AI models such as transformers faster from the bottom up: matrix multiplication, cache-aware packing and micro-kernels.',
      es: 'Un mes dedicado a acelerar modelos de IA como los transformers desde abajo: producto de matrices, empaquetado según la caché y micro-kernels.',
    },
    'uniovi-qhpc': {
      en: 'I created LazyQML, an open-source library on PyPI, and designed its parallel engine, pLazyQML. I am the first author of five publications from this time.',
      es: 'Creé LazyQML, una biblioteca de código abierto en PyPI, y diseñé su motor paralelo, pLazyQML. De esta etapa son cinco publicaciones como primer autor.',
    },
    'msc-ai': {
      en: 'Completed while working as a researcher in the QHPC group.',
      es: 'Cursado mientras trabajaba como investigador en el grupo QHPC.',
    },
    'bsc-informatics': {
      en: 'Ten Honours, concentrated in systems, infrastructure and software deployment. My thesis, the energy-aware cluster above, was graded 10/10 with Honours.',
      es: 'Diez Matrículas de Honor, concentradas en sistemas, infraestructura y despliegue de software. Mi TFG, el clúster con ahorro de energía de más arriba, obtuvo un 10 con Matrícula de Honor.',
    },
  },
} as const;

export const publications = {
  intro: {
    en: 'Eight publications, five of them as first author.',
    es: 'Ocho publicaciones, cinco de ellas como primer autor.',
  },
  first: { en: 'First author', es: 'Primer autor' },
  coauthor: { en: 'Co-author', es: 'Coautor' },
  /** {n} is the number of publications. */
  showAll: { en: 'Show all {n} publications', es: 'Ver las {n} publicaciones' },
} satisfies Record<string, Localized>;

export const more = {
  play: { en: 'Play the video', es: 'Reproducir el vídeo' },
  pause: { en: 'Pause the video', es: 'Pausar el vídeo' },
} satisfies Record<string, Localized>;

export const toolbox = {
  title: { en: 'Toolbox', es: 'Herramientas' },
  intro: {
    en: 'From the models down to the machines they run on.',
    es: 'De los modelos a las máquinas en las que se ejecutan.',
  },
  proven: { en: 'Used in the work above', es: 'Usadas en el trabajo de arriba' },
  also: { en: 'Also used', es: 'También he usado' },
} satisfies Record<string, Localized>;

export const certificates = {
  intro: {
    en: 'From the mathematics behind the models to the cloud that runs them.',
    es: 'De las matemáticas que hay detrás de los modelos a la nube que los ejecuta.',
  },
  verify: { en: 'Verify', es: 'Verificar' },
  /** {n} is the number of certifications. */
  showAll: { en: 'Show all {n} certifications', es: 'Ver las {n} certificaciones' },
  /** Followed by the year of the first one. */
  total: { en: 'courses and certifications since', es: 'cursos y certificaciones desde' },
} satisfies Record<string, Localized>;

export const about = {
  title: { en: 'About me', es: 'Sobre mí' },
  photo: { en: 'Diego García Vega in a café', es: 'Diego García Vega en una cafetería' },
  paragraphs: [
    {
      en: 'I started programming at 15, and in 2018 an experiment I took part in ran aboard the International Space Station. The machines have grown since then: a teaching cluster, GPU servers, a supercomputer and a quantum computer.',
      es: 'Empecé a programar a los 15 años, y en 2018 un experimento en el que participé se ejecutó a bordo de la Estación Espacial Internacional. Desde entonces las máquinas han ido creciendo: un clúster docente, servidores con GPU, un supercomputador y un ordenador cuántico.',
    },
    {
      en: 'Today I work at CSIC, the Spanish National Research Council, in its Momentum digital-talent programme. I have presented my research at conferences such as IEEE MELECON in Porto and SARTECO in A Coruña.',
      es: 'Hoy trabajo en el CSIC, el Consejo Superior de Investigaciones Científicas, en su programa de talento digital Momentum. He presentado mi investigación en congresos como IEEE MELECON, en Oporto, y SARTECO, en A Coruña.',
    },
  ],
} as const;

export const contact = {
  title: { en: "Let's talk", es: 'Hablemos' },
  cta: {
    en: 'Hiring for ML infrastructure, MLOps or HPC engineering? Message me on LinkedIn; my CV is one click away.',
    es: '¿Buscas a alguien para infraestructura de ML, MLOps o ingeniería HPC? Escríbeme por LinkedIn; mi CV está a un clic.',
  },
} satisfies Record<string, Localized>;
