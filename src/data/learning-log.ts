/**
 * src/data/learning-log.ts
 *
 * Momentum learning log (Spanish only). The reflections are Diego's own words:
 * keep them verbatim, emoji included.
 */

export type LogMedia = 'lazyqml' | 'asthma' | 'advent' | 'breakout' | 'posterSounds' | 'posterQcnn';

export interface LogEntry {
  title: string;
  publisher?: string;
  authors?: string;
  /** As printed on the page: 'DD/MM/YYYY' or a range. */
  date?: string;
  hours?: number;
  tags?: string[];
  link?: string;
  media?: LogMedia;
  reflection?: string;
  html?: string;
}

const lazyqmlExample = `<pre tabindex="0"><code>from sklearn.datasets import load_iris
from lazyqml.lazyqml import *

# Load data
data = load_iris()
X = data.data
y = data.target

classifier = QuantumClassifier(nqubits={4}, classifiers={Model.QNN, Model.QSVM}, epochs=10)

# Fit and predict
classifier.fit(X=X, y=y, test_size=0.4)</code></pre>
<table>
  <thead>
    <tr>
      <th scope="col">Model</th>
      <th scope="col">Embedding</th>
      <th scope="col">Ansatz</th>
      <th scope="col">Accuracy</th>
      <th scope="col">F1 Score</th>
      <th scope="col">Time (s)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>QSVM</td>
      <td>Amplitude Embedding</td>
      <td>~</td>
      <td>83%</td>
      <td>0.82</td>
      <td>447.8</td>
    </tr>
    <tr>
      <td>QSVM</td>
      <td>RZ Embedding</td>
      <td>~</td>
      <td>79%</td>
      <td>0.78</td>
      <td>48.7</td>
    </tr>
    <tr>
      <td>QSVM</td>
      <td>RY Embedding</td>
      <td>~</td>
      <td>79%</td>
      <td>0.78</td>
      <td>48.2</td>
    </tr>
    <tr>
      <td>QSVM</td>
      <td>RX Embedding</td>
      <td>~</td>
      <td>79%</td>
      <td>0.78</td>
      <td>48.3</td>
    </tr>
    <tr>
      <td>QNN</td>
      <td>RY Embedding</td>
      <td>HCzRx</td>
      <td>79%</td>
      <td>0.78</td>
      <td>31.5</td>
    </tr>
  </tbody>
</table>`;

export const projects: LogEntry[] = [
  {
    title: "LazyQML",
    tags: ["Python", "PyTorch", "Pennylane", "⚪ En desarrollo"],
    media: "lazyqml",
    reflection: "Desarrollar LazyQML ha sido una experiencia emocionante, permitiendo la evaluación rápida y sencilla de modelos de Quantum Machine Learning (QML). Un claro ejemplo de su simplicidad es que, con solo dos líneas de código, se pueden obtener resultados de distintos modelos de machine learning cuántico. Esta librería está diseñada para ser modular, eficiente y fácil de integrar en entornos de Quantum High-Performance Computing (QHPC), facilitando así el avance de la comunidad QML. 📔💻",
    html: lazyqmlExample,
  },
  {
    title: "Asthma Detection App",
    tags: ["Python", "Streamlit"],
    media: "asthma",
    reflection: "Este proyecto me permitió aplicar conocimientos de inteligencia artificial 🤖 y procesamiento de señales de audio 🎧 en un contexto médico, enfocándome en la detección de patrones respiratorios para evaluar la posibilidad de asma 💨. A través del desarrollo de la interfaz con Streamlit 🖥️, comprendí la importancia de diseñar herramientas accesibles y funcionales, asegurando una experiencia sencilla para el usuario 👩‍⚕️. La integración de modelos de IA para el análisis de audio me llevó a reflexionar sobre la precisión y limitaciones de estos enfoques ⚖️, así como la necesidad de validación en entornos clínicos 🏥. Además, trabajar en la presentación de resultados mediante indicadores visuales 🔍, como el de gravedad 🟢🟡🟠🔴, reforzó la relevancia de la claridad en la comunicación de datos médicos 📊. Este proceso me ayudó a consolidar habilidades técnicas en desarrollo de software 💻 y análisis de audio, además de fomentar una mayor conciencia sobre la aplicación responsable de la tecnología en el ámbito de la salud ⚠️.",
  },
  {
    title: "Advent of Code 2024",
    tags: ["Python", "⚪ En desarrollo"],
    media: "advent",
    reflection: "Participar en el Advent of Code 2024 ha fortalecido mis habilidades en resolución de problemas y programación. El video animado que acompaña este texto ilustra perfectamente este proceso, mostrando cómo resolver un desafío de búsqueda del camino menos costoso en un laberinto mediante algoritmos como Dijkstra o A*. Ver la solución en acción me ha permitido comprender mejor estos conceptos y aplicarlos de manera más eficiente. Con 33 estrellas ⭐ acumuladas, sigo avanzando en el reto, consolidando conocimientos y perfeccionando mis habilidades con cada nuevo problema. Mi objetivo es completar todas las ediciones, reflexionando sobre los aprendizajes y mejoras a lo largo del camino.",
  },
  {
    title: "Atari Breakout Reinforcement Learning",
    tags: ["Python", "PyTorch"],
    media: "breakout",
    reflection: "Desarrollar este proyecto de Aprendizaje por Refuerzo para entrenar un modelo capaz de ganar en Breakout ha sido un reto emocionante y una gran oportunidad de aprendizaje. Uno de los mayores logros fue optimizar el entrenamiento en GPU ⚡, lo que me permitió mejorar el rendimiento y entender mejor la distribución de carga computacional. También aprendí la importancia de congelar configuraciones para asegurar que el entrenamiento sea reproducible. Otro hito clave fue integrar visión por computadora (OpenCV) 🖥️👀, lo que me ayudó a desacoplar el modelo del juego y extraer información visual en tiempo real. Este proyecto ha sido una experiencia increíble para mejorar en aprendizaje por refuerzo, optimización computacional y visión por computador. ¡Sigo explorando y mejorando! 💡🔥",
  },
];

export const contributions: LogEntry[] = [
  {
    title: "LazyQML: A Python library to benchmark Quantum Machine Learning models.",
    publisher: "30th International European Conference on Parallel and Distributed Computing (Euro-Par 2024). Madrid ",
    authors: "García-Vega, D.; Plou Llorente, F.; Leal Castaño, A.; Combarro, E.F.; Ranilla, J.",
    date: "30/8/2024",
    tags: ["Congreso", "🌍 International", "🇪🇺 European", "Artículo"],
    media: "lazyqml",
    reflection: "Desarrollar LazyQML ha sido una experiencia emocionante, combinando el mundo de la computación cuántica con el desarrollo de software de calidad. Esta librería nació con el objetivo de facilitar la evaluación de modelos de Quantum Machine Learning (QML), haciendo que los investigadores y desarrolladores puedan comparar su rendimiento de manera rápida y sencilla. Durante el proceso, aprendí a lanzar un paquete en PyPI, gestionar su mantenimiento y automatizar pruebas con GitHub Actions. También puse en práctica el uso de GitHub Pages para crear una documentación clara y accesible. Diseñé la librería con un enfoque modular y orientado a objetos, asegurando que fuera eficiente para entornos de Quantum High-Performance Computing (QHPC), sin perder de vista la facilidad de uso. El resultado es una herramienta optimizada, fácil de integrar y lista para ayudar a la comunidad QML a avanzar más rápido. 📔💻",
  },
  {
    title: "Application of Quantum Machine Learning for Detection of Adventitious Respiratory Sounds.",
    publisher: "1st International Workshop on Sound Signal Processing Applications. Cádiz",
    authors: "Plou Llorente, F.; García-Vega, D.; Leal Castaño, A.; González Martínez, F.D.; Cañadas-Quesada, F.J.; Ranilla, J.",
    date: "02/07/2024 - 08/07/2024",
    tags: ["Congreso", "🌍 International", "Póster"],
    media: "posterSounds",
    reflection: "Durante la realización de este póster, se reforzaron conocimientos clave en Quantum Machine Learning (QML) aplicados a señales biomédicas, combinando teoría con experimentación en High-Performance Computing (HPC) para optimizar pruebas y garantizar trazabilidad. También se profundizó en teoría de la señal y en las particularidades del análisis de audios pulmonares en el sector clínico. Más allá de lo técnico, este trabajo ayudó a transformar estudios complejos en un diseño visual más claro y atractivo, mejorando la forma de plasmar desarrollos en investigación de manera gráfica y efectiva. 🚀✨",
  },
  {
    title: "Hierarchical QCNNs and parameter optimization through bioinspired algorithms.",
    publisher: "24th Computational and Mathematical Methods in Science and Engineering Conference. Cádiz",
    authors: "Plou Llorente, F.; García-Vega, D.; Leal Castaño, A.; Salvador Navarro, A.A.; Combarro, E.F.; Cortina, R.",
    date: "02/07/2024 - 08/07/2024",
    tags: ["Congreso", "🌍 International", "Póster"],
    media: "posterQcnn",
    reflection: "Este trabajo permitió una primera aproximación personal a las Quantum Convolutional Neural Networks (QCNNs) jerárquicas, explorando su arquitectura y comportamiento. Además, se investigaron métodos bioinspirados para la optimización de parámetros, descubriendo su potencial para mejorar el rendimiento de modelos cuánticos. La experimentación fue clave, no solo para comprender estas técnicas, sino también para desarrollar estrategias eficientes de prueba y ajuste en entornos de alto cómputo. Finalmente, la síntesis visual de estos conceptos complejos ayudó a mejorar la forma de comunicar hallazgos de manera clara y atractiva. ⚙️🦠",
  },
  {
    title: "Exploring Hybrid Quantum-Classical Machine Learning for Respiratory Sound Analysis",
    publisher: "The 22nd IEEE Mediterranean Electrotechnical Conference . Porto ",
    authors: "García-Vega, D.; González-Castillo, S.; Combarro, E.F.; Ranilla, J.",
    date: "25/06/2024 - 27/06/2024",
    tags: ["Congreso", "🌍 International", "🇪🇺 European", "Artículo"],
    reflection: "Desarrollar el artículo y la ponencia sobre Exploring Hybrid Quantum-Classical Machine Learning for Respiratory Sound Analysis fue una experiencia muy enriquecedora. 🌟 Al ser mi primer congreso internacional en Oporto 🇵🇹 y presentar en inglés por primera vez, me enfrenté a nuevos retos que me ayudaron a crecer. La investigación me permitió explorar técnicas innovadoras 🧠, mientras que la ponencia me enseñó a comunicar mis ideas de manera clara y efectiva. ✨ Este congreso no solo me dio la oportunidad de compartir mi trabajo, sino también de aprender de otros investigadores 🌍, ampliando mi perspectiva y reafirmando la importancia del aprendizaje continuo y la colaboración internacional. 🤝",
  },
  {
    title: "Algunos experimentos en la detección de enfermedades respiratorias con procesamiento de señales sonoras y quantum machine learning.",
    publisher: "XXXIV Jornadas de Paralelismo. Coruña",
    authors: "García-Vega, D.; González-Castillo, S.; Combarro, E.F.; Ranilla, J.",
    date: "17/06/2024 - 19/06/2024",
    tags: ["Congreso", "🇪🇸 National", "Artículo"],
    reflection: "Durante mi presentación en el congreso SARTECO 2024 en A Coruña, en el workshop de Computación Cuántica, tuve la oportunidad de sumergirme en un ambiente académico de alto nivel, rodeado de expertos en el campo. 🎓 Las preguntas y comentarios de los asistentes fueron muy valiosos, ya que me ayudaron a reflexionar sobre mi trabajo y a abordar aspectos que quizás no había considerado. 💡 Resolver las dudas de manera efectiva me permitió no solo reforzar mis conocimientos, sino también afinar mis habilidades para comunicar conceptos complejos de manera clara. Esta experiencia fue muy enriquecedora, pues pude aprender de profesionales con amplia experiencia y, al mismo tiempo, contribuir al debate sobre los avances en computación cuántica. 🚀 Sin duda, el intercambio de ideas en este tipo de entornos es esencial para seguir creciendo en este campo tan fascinante. 🌍",
  },
  {
    title: "Avances en la clasificación de señales biomédicas con kernels cuánticos y otras técnicas de quantum machine learning.",
    publisher: " 8º Encuentro ALAMA: Álgebra Lineal, Análisis Matricial y Aplicaciones. Gijón ",
    authors: "García-Vega, D.; González-Castillo, S.; Combarro, E.F.; Ranilla, J.",
    date: "12/06/2024 - 14/06/2024",
    tags: ["Congreso", "🇪🇸 National", "Artículo"],
    reflection: "Este artículo de congreso marcó un hito significativo en mi carrera, ya que representó mi primera ponencia en el fascinante mundo de la computación cuántica y el aprendizaje automático cuántico (Quantum Machine Learning). Al venir del ámbito de la informática clásica, fue un salto cuántico tanto en el enfoque como en el contenido, un desafío que me permitió explorar nuevas fronteras del conocimiento. Durante este evento, no solo aprendí conceptos fundamentales de la teoría cuántica y sus aplicaciones en el campo de la inteligencia artificial, sino que también adquirí habilidades de transmisión de conocimiento y ponencia en público. Este congreso me permitió sumergirme en la interacción entre la teoría y la práctica cuántica, ampliando mi perspectiva sobre el futuro de la computación.",
  },
];

export const certificates: LogEntry[] = [
  // TODO(diego): the next 11 entries have no reflection yet. Add a `reflection` to each.
  {
    title: "Data Analytics Foundations",
    authors: "DeepLearning.AI",
    date: "11/08/2026",
    hours: 27,
    link: "https://learn.deeplearning.ai/certificates/93b8e472-bcdd-4b63-a15e-6db8de635248",
  },
  {
    title: "Deep Learning Specialization",
    authors: "DeepLearning.AI",
    date: "31/07/2026",
    hours: 127,
    link: "https://learn.deeplearning.ai/certificates/52ccaf15-c8ba-4035-95b8-a04038414d23",
  },
  {
    title: "Generative AI Essentials on AWS",
    authors: "Amazon Web Services",
    date: "25/05/2026",
    hours: 8,
  },
  {
    title: "Mathematics for Machine Learning and Data Science",
    authors: "DeepLearning.AI",
    date: "22/04/2026",
    hours: 94,
    link: "https://learn.deeplearning.ai/certificates/a719fa71-f8f4-47d2-993a-9ef894c38170",
  },
  {
    title: "Statistical Learning with Python",
    authors: "Stanford Online (edX)",
    date: "24/02/2026",
    hours: 55,
    link: "https://courses.edx.org/certificates/83cdf8e7a21c45349c7eaeff735aa7ba",
  },
  {
    title: "CS50’s Introduction to Artificial Intelligence with Python",
    authors: "HarvardX (edX)",
    date: "29/07/2025",
    link: "https://courses.edx.org/certificates/cccac8c5812649f3a883691c258a5d67",
  },
  {
    title: "Escuela de Verano AIHUB 2025",
    authors: "AIHUB-CSIC. Zaragoza",
    date: "30/06/2025 - 04/07/2025",
  },
  {
    title: "Programación de microcontroladores STM32",
    authors: "CSIC",
    date: "05/05/2025 - 06/06/2025",
    hours: 30,
  },
  {
    title: "La IA generativa como aliada en el trabajo",
    authors: "CSIC",
    date: "21/04/2025 - 16/05/2025",
    hours: 25,
  },
  {
    title: "Toma de decisiones y explotación de datos con Business Intelligence (BI)",
    authors: "CSIC",
    date: "09/04/2025 - 11/04/2025",
    hours: 15,
  },
  {
    title: "El portfolio como instrumento de aprendizaje y desarrollo profesional",
    authors: "CSIC",
    date: "03/03/2025 - 04/04/2025",
    hours: 75,
  },
  {
    title: "Quantum Machine Learning Workshop",
    publisher: "MyQML Quantum Computing Workshop",
    authors: "Eviden - Jornada de Computación Cuántica en Asturias",
    date: "20/02/2025",
    link: "https://www.linkedin.com/posts/eviden_jornada-de-computaci%C3%B3n-cu%C3%A1ntica-en-asturias-activity-7292505926576558080-G7Cj/?originalSubdomain=es",
    reflection: "La jornada de Computación Cuántica en Asturias fue una oportunidad para aprender más sobre los fundamentos y aplicaciones del Quantum Machine Learning. 🤖✨ Durante el taller, conocí myQML, una librería de Eviden, y exploré su capacidad para adaptar y transpilar circuitos cuánticos a diversas librerías de computación cuántica, lo que permite comparar resultados entre ellas. 🔄💻 También pude analizar algunas de las posibles aplicaciones de esta tecnología en distintos ámbitos de investigación y desarrollo. 🚀🔬",
  },
  {
    title: "Machine Learning with Python",
    publisher: "Certificación en Machine Learning",
    authors: "FreeCodeCamp",
    date: "14/01/2025",
    link: "https://www.freecodecamp.org/certification/DiegoGV/machine-learning-with-python-v7",
    reflection: "Este curso de Machine Learning con Python fue una buena oportunidad para poner a prueba mis conocimientos y ver cómo se adaptaban a una certificación profesional. 📚✅ Gracias a mi experiencia previa, tanto en el ámbito académico como profesional, completar los desafíos resultó bastante fluido, ya que muchos de los conceptos y herramientas, como scikit-learn, ya me eran familiares. 💻🤖 Aun así, fue interesante repasar metodologías, reforzar buenas prácticas y estructurar mejor lo que ya sabía. En general, fue una experiencia útil para validar mis habilidades y afianzar mi confianza en el campo del aprendizaje automático. 🚀🔍",
  },
  {
    title: "Scientific Computing with Python",
    publisher: "Certificación en Computación Científica",
    authors: "FreeCodeCamp",
    date: "08/01/2025",
    link: "https://www.freecodecamp.org/certification/DiegoGV/scientific-computing-with-python-v7",
    reflection: "El curso de Computación Científica con Python fue una gran oportunidad para reforzar y organizar mis conocimientos en análisis computacional. 🐍💡 Gracias a mi experiencia previa, el aprendizaje resultó bastante fluido, permitiéndome repasar estructuras de datos, algoritmos de optimización y técnicas de procesamiento numérico de manera práctica. 💻📊 Más que un reto, cada módulo fue una confirmación de cómo Python puede ser una herramienta poderosa en el ámbito científico, combinando eficiencia y flexibilidad para resolver problemas complejos. En general, fue una experiencia útil para afianzar habilidades y aplicarlas con mayor confianza. 🚀🔬",
  },
  {
    title: "Intro to Deep Learning",
    publisher: "Curso de Introducción al Deep Learning",
    authors: "Kaggle",
    date: "07/01/2025",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/intro-to-deep-learning",
    reflection: "El curso de Introducción al Deep Learning de Kaggle fue una buena oportunidad para repasar y poner a punto mis conocimientos en este campo. 🔄🧠 A veces, al centrarnos en conceptos más avanzados, dejamos de lado lo básico, por lo que refrescar estos fundamentos me pareció una forma útil de prepararme para mi nuevo trabajo. 💻✅ Cada ejercicio me ayudó a recordar principios esenciales que pueden pasarse por alto, reafirmando que, en muchas ocasiones, lo simple es más efectivo que lo complicado. Siguiendo esta mentalidad, busco seguir aprendiendo y repasando todos los días para mejorar constantemente. 🚀📚",
  },
  {
    title: "Feature Engineering",
    publisher: "Curso de Ingeniería de Características",
    authors: "Kaggle",
    date: "19/07/2024",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/feature-engineering",
    reflection: "El curso de Ingeniería de Características de Kaggle fue una excelente oportunidad para profundizar en el crucial proceso de preprocesado de datos. 📊🔧 Aprendí que un buen preprocesado es esencial para garantizar que nuestras tareas como ingenieros de datos sean efectivas, ya que podemos evitar sesgos y resultados indeseados si utilizamos métodos apropiados. Cada módulo me ayudó a entender que transformar los datos de manera adecuada es tan importante como elegir el algoritmo correcto, y cómo esto puede marcar la diferencia en el desempeño de un modelo de machine learning. Al darle la importancia que merece a este paso, me siento más preparado para abordar proyectos de IA de manera más precisa y confiable. 🚀💡",
  },
  {
    title: "Data Visualization",
    publisher: "Curso de Visualización de Datos",
    authors: "Kaggle",
    date: "17/09/2023",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/data-visualization",
    reflection: "El curso de Visualización de Datos transformó mi perspectiva sobre cómo comunicar información compleja. 📈🎨 Más allá de crear gráficos, aprendí a contar historias a través de datos, utilizando herramientas como matplotlib y seaborn para convertir números en narrativas visuales convincentes. Cada ejercicio fue una lección sobre la importancia de la comunicación clara y efectiva en ciencia de datos. 🌟🔍",
  },
  {
    title: "Intermediate Machine Learning",
    publisher: "Curso Intermedio de Machine Learning",
    authors: "Kaggle",
    date: "16/09/2023",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/intermediate-machine-learning",
    reflection: "El curso Intermedio de Machine Learning de Kaggle fue una excelente oportunidad para repasar y reflexionar sobre mis conocimientos en este campo. 📚💡 Me permitió hacer una introspección sobre mis aptitudes y consolidar técnicas más avanzadas, como los métodos de ensemble, el manejo de datos faltantes y las estrategias de validación más sofisticadas. Aunque ya tenía una comprensión básica, este curso me ayudó a profundizar en los detalles y a entender que el verdadero reto del machine learning está en los pequeños ajustes y la experimentación continua. Ahora, me siento más preparado para abordar proyectos complejos con una perspectiva más crítica y refinada. 🚀🔍",
  },
  {
    title: "Python",
    publisher: "Curso Fundamental de Python",
    authors: "Kaggle",
    date: "13/09/2023",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/python",
    reflection: "Mi viaje con Python comenzó a los 15 años, siendo autodidacta, y ha sido una aventura de aprendizaje constante. 🐍💡 Este curso fundamental de Python me sirvió para comprobar que todo ese conocimiento, las ganas y la pasión que he invertido por cuenta propia son fácilmente traducibles a un entorno profesional. Completar los desafíos de la certificación me permitió ver cómo mi experiencia personal con el lenguaje se adapta a proyectos más estructurados, reforzando mi confianza en mis habilidades y mi capacidad para aplicar Python de manera eficiente en un contexto profesional. 🚀💻",
  },
  {
    title: "Pandas",
    publisher: "Curso de Manipulación de Datos con Pandas",
    authors: "Kaggle",
    date: "12/09/2023",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/pandas",
    reflection: "El curso de Pandas fue una lección sobre el poder de la manipulación de datos en Python. 📊🐼 Aprendí a transformar, filtrar y analizar conjuntos de datos complejos con sencillez y eficacia. Cada función y método era una herramienta precisa que me permitía desvelar información subyacente en los datos. Más allá de la técnica, comprendí que los datos son otra forma de lenguaje. 🔍🌟",
  },
  {
    title: "Intro to Machine Learning",
    publisher: "Curso de Introducción al Machine Learning",
    authors: "Kaggle",
    date: "08/09/2023",
    link: "https://www.kaggle.com/learn/certification/diegogarcavega/intro-to-machine-learning",
    reflection: "Este curso de Introducción al Machine Learning en Kaggle fue una excelente manera de prepararme para mis estudios de máster en IA. 🎓💡 A través de él, pude revisar y afianzar muchos de los conceptos que ya conocía, desde los fundamentos de los modelos de regresión hasta los primeros pasos en árboles de decisión. Aunque ya tenía cierta comprensión de estos temas, el curso me permitió reforzar mi conocimiento y asegurarme de tener una base sólida para enfrentar desafíos más complejos en el futuro. Fue una forma ideal de repasar lo aprendido y asegurarme de que mis habilidades están bien afianzadas antes de comenzar mi máster. 🚀🤖",
  },
  {
    title: "Deep Learning Fundamentals",
    publisher: "Curso Introducción al Deep Learning",
    authors: "NVIDIA",
    date: "22/06/2022",
    link: "https://learn.nvidia.com/certificates?id=8d08afaac49f48fe94295c4309d7fea3#",
    reflection: "El curso de Deep Learning de NVIDIA fue mi primera experiencia formal en este campo, permitiéndome explorar los fundamentos de las redes neuronales profundas de una manera práctica y aplicada. 🧠💻 A lo largo del curso, trabajé en proyectos interesantes, como la clasificación de animales y el fine-tuning de un modelo de clasificación de imágenes para ajustarlo a una especie específica, lo que me permitió experimentar de primera mano cómo se pueden adaptar estos modelos a distintos escenarios. 🐶📊 Fue emocionante descubrir el potencial de esta tecnología y las posibilidades que ofrece en múltiples sectores, motivándome a seguir explorando el mundo del Deep Learning. 🚀🔍",
  },
];
