# manuelgr.dev

Web personal: la portada con el portfolio y la sección de guías. HTML, CSS y JavaScript sin librerías ni compilación; Vercel publica el repo tal cual.

## Arrancarla en local (Mac)

```bash
cd ~/Proyectos/Projects/PaginaWeb
python3 -m http.server 8000
```

Abre http://localhost:8000/ para la portada y http://localhost:8000/guias/ para las guías. Para pararlo, `Ctrl + C` en el Terminal.

Hace falta el servidor porque el navegador no carga módulos de JavaScript (`import`) si abres el fichero con doble clic. Cuando cambies un fichero y no veas el cambio, recarga con `Cmd + Shift + R`.

## Estructura

Cada página tiene su HTML en su sitio, y sus estilos y scripts en `css/` y `js/`, en una carpeta con el nombre de la página.

```
PaginaWeb/
├── index.html                  portada (solo el HTML)
├── guias/
│   ├── index.html              página de guías
│   ├── contenido/              las guías: datos, lecciones e imágenes
│   └── LEEME.md                cómo dar de alta guías y escribir lecciones
├── css/
│   ├── inicio/                 estilos de la portada
│   └── guias/                  estilos de las guías
└── js/
    ├── inicio/                 scripts de la portada
    └── guias/                  scripts de las guías
```

### Portada

```
css/inicio/                     se cargan en este orden en index.html
├── base.css                    reset, colores claro/oscuro, tipografía, bandas y títulos
├── botones.css                 .btn y sus variantes
├── cabecera.css                menú fijo y botones de idioma y tema
├── portada.css                 saludo, nombre, rol y bio
├── infografia.css              banda oscura con datos y línea de tiempo
├── animaciones.css             animaciones de trycert y ServerForge CLI
├── proyectos.css               proyectos desarrollados
├── tecnologias.css             iconos, filtros y ficha de cada tecnología
├── recorrido.css               mi recorrido y certificaciones
├── contacto.css                contacto y pie
└── modal.css                   ventana con el detalle

js/inicio/                      se cargan en este orden al final de index.html
├── datos.js                    proyectos, trayectoria, certificaciones y tecnologías
├── animaciones.js              HTML de las animaciones
├── i18n.js                     textos en español e inglés y traducción de la página
├── piezas.js                   trozos de HTML reutilizables
├── modal.js                    ventana con el detalle
├── tema.js                     modo claro / oscuro
├── idioma.js                   botón de idioma
├── contacto.js                 botón que copia el email
├── infografia.js               línea de tiempo de 2023 a hoy
├── tecnologias.js              sección de tecnologías
├── render.js                   dibuja las secciones a partir de datos.js
└── inicio.js                   arranque
```

Para cambiar el contenido de la portada (un proyecto nuevo, un trabajo, una certificación o una tecnología), casi siempre basta con tocar `js/inicio/datos.js`. Los textos fijos están en `index.html`: cada uno lleva su traducción en el atributo `data-en`.

Los scripts de la portada son scripts normales que comparten variables entre sí, así que el orden de las etiquetas `<script>` importa: cada fichero usa lo que definen los anteriores. Los de las guías son módulos con `import`, así que cada fichero dice lo que usa y el orden da igual.

Los estilos responsive de cada sección están al final de su propio fichero.

### Guías

Todo lo necesario para crear guías está en [guias/LEEME.md](guias/LEEME.md).

## Lo que se guarda en el navegador

El tema (`pf-theme-fusion`) y el idioma (`pf-lang`) son los mismos en la portada y en las guías, así que se mantienen al pasar de una a otra. Las guías guardan además el progreso (`pf-guide-progress`) y si el panel de práctica está abierto (`pf-lab-open`).

## Publicar

Al subir los cambios al repo, Vercel publica la web tal cual, sin compilar nada.
