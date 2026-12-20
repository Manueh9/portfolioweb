/* Contenido de la portada: proyectos, trayectoria, certificaciones y tecnologías.
   Para añadir o cambiar algo de la web, casi siempre es aquí. */
const PROJECTS = [
  {
    id:'trycert', art:'trycert', name:'trycert', mono:'TC', year:'2026',
    tagline:{es:'Proyecto personal en producción: emisión de certificados PDF con QR y verificación pública, sobre .NET 10 e infraestructura propia.', en:'Personal project in production: PDF certificate issuing with QR and public verification, on .NET 10 and self-hosted infrastructure.'},
    desc:{es:'Proyecto personal en producción sobre infraestructura propia. Emite certificados en PDF con identificador único, código QR y una página pública de verificación. Es API-first: además del panel web, expone una API REST para emitir certificados de forma automática. La parte con más trabajo no es la aplicación, sino la operación: contenedores, proxy inverso, HTTPS de extremo a extremo, CI/CD con tests y despliegues sin downtime mediante healthchecks.', en:'Personal project running in production on self-hosted infrastructure. It issues PDF certificates with a unique ID, a QR code and a public verification page. It is API-first: beyond the web panel, it exposes a REST API to issue certificates automatically. The heaviest part is not the application but the operations: containers, reverse proxy, end-to-end HTTPS, CI/CD with tests and zero-downtime deployments via healthchecks.'},
    status:{es:'En producción', en:'In production'},
    statusColor:'#34d399',
    metric:'Live', metricLabel:'trycert.com',
    tags:['.NET 10','C#','EF Core','Docker','Caddy'],
    role:{es:'proyecto personal · full-stack & infra', en:'personal project · full-stack & infra'},
    demo:'https://trycert.com', github:'',
    features:[
      {es:'Certificados en PDF con identificador único y código QR', en:'PDF certificates with a unique ID and QR code'},
      {es:'Página de verificación pública: válido / caducado / no encontrado', en:'Public verification page: valid / expired / not found'},
      {es:'API REST para emitir certificados desde otras plataformas', en:'REST API to issue certificates from other platforms'},
      {es:'Panel con marca propia: logo, firma, emisor y caducidad', en:'Branded panel: logo, signature, issuer and expiry'},
      {es:'Recuperación de contraseña, páginas legales y borrado RGPD', en:'Password recovery, legal pages and GDPR deletion'},
      {es:'Desplegado en producción con HTTPS de extremo a extremo', en:'Deployed in production with end-to-end HTTPS'}
    ],
    stack:[
      {label:{es:'Back-end',en:'Back-end'}, items:['.NET 10 / C#','ASP.NET Minimal API','EF Core','Playwright','QRCoder']},
      {label:{es:'Datos & tests',en:'Data & tests'}, items:['SQLite','xUnit']},
      {label:{es:'Infra & deploy',en:'Infra & deploy'}, items:['Docker','Caddy 2','Cloudflare','Hetzner','Resend']}
    ]
  },
  {
    id:'sforge', art:'sforge', name:'ServerForge CLI', mono:'SF', year:'2026',
    tagline:{es:'CLI en Python que automatiza la configuración y el hardening inicial de servidores Ubuntu. De horas a minutos, en un solo comando.', en:'Python CLI that automates the initial setup and hardening of Ubuntu servers. From hours to minutes, in a single command.'},
    desc:{es:'ServerForge CLI es una herramienta de línea de comandos que empaqueta todo el proceso de puesta a punto de un servidor Linux recién provisionado: actualización del sistema, instalación y aseguramiento de SSH, firewall, protección contra fuerza bruta, gestión de usuarios, zona horaria, swap y tareas programadas. Expone cada tarea como un flag independiente y ofrece un flujo guiado --all que ejecuta las diez fases en el orden correcto y de forma idempotente. Está publicada en PyPI e instalable con pip.', en:'ServerForge CLI is a command-line tool that packages the whole process of setting up a freshly provisioned Linux server: system update, SSH installation and hardening, firewall, brute-force protection, user management, timezone, swap and scheduled tasks. It exposes each task as an independent flag and offers a guided --all flow that runs the ten phases in the right order and idempotently. It is published on PyPI and installable with pip.'},
    status:{es:'Publicado en PyPI', en:'Published on PyPI'},
    statusColor:'#34d399',
    metric:'v1.0', metricLabel:'serverforge-cli',
    tags:['Python','CLI','Rich','pytest','GitHub Actions'],
    role:{es:'creador · diseño & desarrollo', en:'creator · design & development'},
    demo:'https://pypi.org/project/serverforge-cli/', github:'https://github.com/Manueh9/ServerSetup_CLI',
    features:[
      {es:'11 módulos: sistema, SSH, Git, firewall, fail2ban, usuarios, cron, swap…', en:'11 modules: system, SSH, Git, firewall, fail2ban, users, cron, swap…'},
      {es:'Flujo --all con 10 fases idempotentes y pasos interactivos', en:'--all flow with 10 idempotent phases and interactive steps'},
      {es:'Arquitectura en 3 capas: CLI, comandos y lógica de sistema', en:'3-layer architecture: CLI, commands and system logic'},
      {es:'Detección del usuario real tras sudo (SUDO_USER)', en:'Real-user detection behind sudo (SUDO_USER)'},
      {es:'Suite de 173 tests con mocks; CI en Python 3.11 y 3.12', en:'Suite of 173 tests with mocks; CI on Python 3.11 and 3.12'},
      {es:'Interfaz en terminal con tablas y barras de uso (Rich)', en:'Terminal UI with tables and usage bars (Rich)'}
    ],
    stack:[
      {label:{es:'Lenguaje',en:'Language'}, items:['Python 3.12','Bash']},
      {label:{es:'CLI & UI',en:'CLI & UI'}, items:['argparse','Rich']},
      {label:{es:'Testing & CI',en:'Testing & CI'}, items:['pytest','pytest-mock','GitHub Actions']},
      {label:{es:'Sistema',en:'System'}, items:['Ubuntu Server','systemd','UFW','fail2ban']}
    ]
  }
];

const TIMELINE = [
  {
    id:'tl-job',
    period:{es:'2023 — actualidad', en:'2023 — present'},
    title:{es:'Desarrollador .NET', en:'.NET Developer'},
    subtitle:{es:'GMAOLinx · Sant Cugat del Vallès (híbrido)', en:'GMAOLinx · Sant Cugat del Vallès (hybrid)'},
    short:{es:'Responsable técnico en España de una plataforma B2B de mantenimiento industrial con más de 100 empresas usuarias: desarrollo en C#/.NET, datos en SQL Server e implantación en el entorno del cliente.', en:'Technical lead in Spain for a B2B industrial maintenance platform used by more than 100 companies: development in C#/.NET, data in SQL Server and deployment at the customer site.'},
    detail:{
      desc:{es:'Cubro desde España las incidencias y el desarrollo de una plataforma B2B de mantenimiento industrial, junto a un equipo internacional. El trabajo recorre el problema entero: análisis, resolución en el código o en la base de datos, y entrega al cliente. También llevo las migraciones de base de datos y la implantación del producto desde cero en el entorno del cliente.', en:'From Spain I cover incidents and development for a B2B industrial maintenance platform, alongside an international team. The work spans the whole problem: analysis, resolution in the code or in the database, and delivery to the customer. I also handle database migrations and deploying the product from scratch in the customer environment.'},
      bullets:[
        {es:'Desarrollo backend en C# / .NET / ASP.NET: análisis de la incidencia, cambio en el código y entrega', en:'Back-end development in C# / .NET / ASP.NET: incident analysis, code change and delivery'},
        {es:'SQL Server: vistas, procedimientos y funciones; optimización de consultas y corrección de datos en producción', en:'SQL Server: views, procedures and functions; query optimization and data fixes in production'},
        {es:'Migraciones de base de datos e implantación del producto desde cero en el entorno del cliente', en:'Database migrations and deploying the product from scratch in the customer environment'},
        {es:'Diagnóstico transversal: resolución de extremo a extremo, desde el código hasta el entorno donde corre la aplicación', en:'Cross-cutting diagnosis: end-to-end resolution, from the code to the environment where the app runs'},
        {es:'Diseño e implementación de APIs REST y lógica de negocio, con patrón MVC y principios SOLID', en:'Design and implementation of REST APIs and business logic, with MVC and SOLID principles'},
        {es:'Git y Azure DevOps bajo Scrum, con contacto directo con cliente', en:'Git and Azure DevOps under Scrum, with direct customer contact'}
      ],
      tech:['C#','.NET','.NET Core','.NET Framework','ASP.NET Web API','LINQ','Entity Framework','EF Core','SQL Server','T-SQL','JavaScript','JSON','MVC','SOLID','Git','Azure DevOps']
    }
  },
  {
    id:'tl-dam',
    period:{es:'Formación', en:'Education'},
    title:{es:'Desarrollo de Aplicaciones Multiplataforma (DAM)', en:'Cross-Platform Application Development (DAM)'},
    subtitle:{es:'Ciclo Formativo de Grado Superior', en:'Advanced Vocational Diploma (FP)'},
    short:{es:'Base sólida en programación, bases de datos y desarrollo multiplataforma (web, escritorio y Android).', en:'Solid foundation in programming, databases and cross-platform development (web, desktop and Android).'},
    detail:{
      desc:{es:'Formación en desarrollo de software multiplataforma: fundamentos de programación, modelado y gestión de bases de datos, y desarrollo de aplicaciones web, de escritorio y Android.', en:'Training in cross-platform software development: programming fundamentals, database modeling and management, and building web, desktop and Android applications.'},
      tech:['Java','Spring Boot','Python','SQL','MySQL','PL/SQL','XML','MVC','Android Studio','Git','GitHub']
    }
  }
];

const CERTS = [
  {
    title:{es:'Developing Secure Software (LFD121)', en:'Developing Secure Software (LFD121)'},
    issuer:'The Linux Foundation',
    date:{es:'ago. 2026', en:'Aug 2026'},
    meta:{es:'válida hasta ago. 2028', en:'valid until Aug 2028'},
    id:'LF-xusgxvmwup',
    skills:[{es:'Desarrollo seguro',en:'Secure development'},{es:'Validación de entradas',en:'Input validation'},{es:'Gestión de secretos',en:'Secrets management'}],
    desc:{es:'Buenas prácticas de desarrollo de software seguro: principios de diseño seguro, validación de entradas, manejo de errores y secretos, uso correcto de criptografía y prevención de las vulnerabilidades más comunes en aplicaciones.', en:'Best practices for developing secure software: secure design principles, input validation, error and secret handling, correct use of cryptography and prevention of the most common application vulnerabilities.'},
    url:''
  },
  {
    title:{es:'Gestión de Proyectos y Fundamentos de metodología Agile', en:'Project Management and Agile Methodology Fundamentals'},
    issuer:'Santander Open Academy',
    date:{es:'mar. 2025', en:'Mar 2025'},
    meta:{es:'8 h · 2 módulos', en:'8 h · 2 modules'},
    id:'OA-2025-0325000936638',
    skills:[{es:'Metodologías ágiles',en:'Agile methodologies'},{es:'Scrum',en:'Scrum'}],
    desc:{es:'Fundamentos de la gestión de proyectos y de las metodologías ágiles: cómo planificar y organizar un proyecto, el marco de trabajo Scrum (roles, eventos y artefactos) y la entrega iterativa de valor para adaptarse al cambio.', en:'Fundamentals of project management and agile methodologies: how to plan and organize a project, the Scrum framework (roles, events and artifacts) and iterative value delivery to adapt to change.'},
    url:'https://lms.santanderopenacademy.com/courses/171'
  },
  {
    title:{es:'Google: Inteligencia Artificial y productividad', en:'Google: Artificial Intelligence and Productivity'},
    issuer:'Santander Open Academy · Google',
    date:{es:'ene. 2025', en:'Jan 2025'},
    meta:{es:'2 h · 2 módulos', en:'2 h · 2 modules'},
    id:'OA-2025-0128000769787',
    skills:[{es:'Inteligencia artificial',en:'Artificial intelligence'},{es:'Google Gemini',en:'Google Gemini'}],
    desc:{es:'Uso de la inteligencia artificial para mejorar la productividad en el día a día: herramientas de IA generativa como Google Gemini, buenas prácticas de uso y casos prácticos para automatizar y agilizar tareas.', en:'Using artificial intelligence to improve day-to-day productivity: generative AI tools like Google Gemini, best practices and practical use cases to automate and speed up tasks.'},
    url:'https://www.santanderopenacademy.com/es/courses/google-artificial-intelligence-and-productivity.html'
  }
];

/* Stack (antes era HTML estático; mismo contenido) */
const STACK = [
  {label:{es:'Lenguajes',en:'Languages'}, items:['C#','JavaScript','SQL','Java','Python']},
  {label:{es:'Back-end',en:'Back-end'}, items:['.NET 10','ASP.NET','EF Core',{es:'Patrón MVC',en:'MVC pattern'},'SOLID']},
  {label:{es:'Datos',en:'Data'}, items:['SQL Server','SQLite','T-SQL',{es:'Optimización',en:'Optimization'}]},
  {label:{es:'Infra y despliegue',en:'Infra & deploy'}, items:['Docker','CI/CD','GitHub Actions','Azure','Linux','Caddy','Cloudflare','Git']}
];
