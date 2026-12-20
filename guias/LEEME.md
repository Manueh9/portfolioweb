# Guías de manuelgr.dev

Sección de guías de la web, hecha con HTML, CSS y JavaScript sin librerías ni compilación. Funciona como React pero sin React: cada pieza de la página es una función que recibe datos y devuelve HTML. El contenido de cada guía vive en su propia carpeta dentro de `guias/contenido/`, separado del código, que está en `css/guias/` y `js/guias/`.

Ahora mismo no hay ninguna guía dada de alta: el catálogo muestra un aviso de que aún no hay guías.

Cómo arrancar la web en local y cómo está organizado todo el repo: [LEEME de la raíz](../LEEME.md).

## Dónde está cada cosa

```
guias/
├── index.html                  la página: cabecera, <main id="app"> y pie
└── contenido/                  lo único que tocas para escribir guías
    ├── registro.js             lista de guías que salen en la web (ahora vacía)
    └── _plantilla/             carpeta a copiar para crear una guía
        ├── guia.js             datos de la guía y su temario
        ├── imagenes/
        └── lecciones/
            └── m1-l1.es.js     ejemplo de lección con todos los bloques

css/guias/
├── tokens.css                  colores, tipografías y modo oscuro
├── base.css                    cabecera, pie, botones e iconos
├── bloques.css                 bloques de lección (código, tablas, ejercicios…)
└── paginas.css                 catálogo, temario y lección

js/guias/
├── app.js                      arranque y rutas
├── interacciones.js            ejercicios, copiar código, marcar como completada
├── nucleo/                     lo que no se ve: idioma, tema, progreso, router, resaltado
├── paginas/                    Catalogo.js · Temario.js · Leccion.js
└── componentes/
    ├── leccion/                un fichero por tipo de bloque (Codigo.js, Test.js…)
    └── ui/                     piezas de las páginas (TarjetaGuia, RutaGuia, PanelPractica…)
```

Las direcciones de la web son `#/` (catálogo), `#/g/<guia>` (temario) y `#/g/<guia>/m1-l2` (lección).

## Dar de alta una guía

1. Copia `guias/contenido/_plantilla` y llama a la copia con el id de la guía, por ejemplo `guias/contenido/csharp`.
2. Rellena `guias/contenido/csharp/guia.js`: el `id` tiene que ser igual que el nombre de la carpeta.
3. Añádela en `guias/contenido/registro.js`:

   ```js
   import csharp from './csharp/guia.js';
   export const GUIAS = [csharp];
   ```

Con `estado: 'preparacion'` la guía sale en el catálogo con su temario, pero no se puede entrar a las lecciones. Cámbialo a `'publicado'` cuando tenga alguna lección escrita.

El icono sale de [devicon.dev](https://devicon.dev) (`icono: 'devicon-csharp-plain'`). Si no está ahí, guarda el tuyo en `imagenes/` y usa `imagen: 'imagenes/logo.svg'` en su lugar.

## Escribir una lección

1. En `guia.js`, marca la lección con `publicada: true`.
2. Crea `lecciones/m1-l1.es.js` (módulo 1, lección 1) dentro de la carpeta de la guía. La forma más rápida es copiar `guias/contenido/_plantilla/lecciones/m1-l1.es.js`, que trae un ejemplo de cada bloque.
3. Si quieres la versión en inglés, crea `m1-l1.en.js` con la misma estructura. Si no existe, la web enseña la española con un aviso (y en la consola verás un 404 de ese fichero: es normal).

Una lección tiene cinco partes:

```js
export default {
  entradilla: 'Frase bajo el título.',
  teoria:   [ /* bloques de la columna central */ ],
  practica: [ /* ejercicios del panel derecho */ ],
  resumen:  [ 'Idea clave 1', 'Idea clave 2' ],
  chuleta:  [ { codigo: 'int n = 5;', texto: 'entero' } ]
};
```

Cada bloque es un objeto con `tipo`, que es el nombre del componente que lo pinta (`js/guias/componentes/leccion/`), y sus datos: es el equivalente a `<Codigo archivo="Program.cs" codigo="…" />` en React.

```js
{ tipo: 'Codigo', archivo: 'Program.cs', codigo: `
    var saludo = "Hola";
    Console.WriteLine(saludo);
`, salida: 'Hola' }
```

## Bloques disponibles

| Tipo | Dónde | Datos |
| :- | :- | :- |
| `Parrafo` | teoría | `texto` |
| `Titulo` | teoría | `texto`, `id` (opcional, para enlazar) |
| `Codigo` | teoría | `codigo`, `archivo`, `salida`, `lenguaje` (opcionales los tres últimos) |
| `Tablero` | teoría | `ejecuta`, `antes`, `despues`: filas `[nombre, tipo, valor, cambia?]` |
| `Tabla` | teoría | `columnas`, `filas`, `columnaDestacada`, `columnasCodigo` |
| `Comparacion` | teoría | `titulo`, `mal: { codigo, error }`, `bien: { codigo, nota }` |
| `Imagen` | teoría | `src` (relativo a la carpeta de la guía), `alt`, `pie` |
| `Consejo` | teoría | `texto` |
| `Completar` | práctica | `id`, `titulo`, `enunciado`, `lineas: [{ codigo: '__ x = 1;', respuestas: ['int', 'var'] }]` |
| `Salida` | práctica | `id`, `titulo`, `codigo`, `respuestas`, `explicacion` |
| `Test` | práctica | `id`, `pregunta`, `opciones`, `correcta` (empieza en 0), `explicacion`, `opcionesTexto` |

Lenguajes para el resaltado: `csharp`, `sql`, `bash`, `dockerfile`, `yaml` y `texto`. Cada guía fija el suyo por defecto con `lenguaje` en `guia.js`, y un bloque puede cambiarlo con su propio `lenguaje`.

## Reglas que conviene recordar

- Los ids de módulos y lecciones no llevan guiones: `m1`, `l2`. El fichero se llama `m1-l2.es.js`.
- Los textos largos (`texto`, `enunciado`, `explicacion`, `nota`, `pregunta`, el resumen) admiten HTML básico: `<strong>`, `<em>`, `<code>`, `<a>`. Los títulos y el código se escapan solos, así que `List<T>` se escribe tal cual.
- El código va entre comillas invertidas y se puede indentar: la sangría común se quita al pintarlo. Dentro no puedes escribir `` ` `` ni `${`; si te hacen falta, escríbelos como `` \` `` y `\${`.
- Los `id` de los ejercicios tienen que ser distintos dentro de una misma lección.
- Si algo no cuadra, mira la consola del navegador (`Cmd + Option + J` en Chrome): avisa de guías o lecciones repetidas, áreas que no existen, bloques con un `tipo` desconocido y lecciones que no se pueden cargar.

## Crear un bloque nuevo

1. Crea `js/guias/componentes/leccion/MiBloque.js`:

   ```js
   import { esc } from '../../nucleo/util.js';
   export default function MiBloque({ titulo, texto }, ctx){
     return `<div class="mi-bloque"><h3>${esc(titulo)}</h3><p>${texto}</p></div>`;
   }
   ```

2. Regístralo en `js/guias/componentes/leccion/index.js` (import y añadirlo a `BLOQUES`).
3. Dale estilos en `css/guias/bloques.css`.
4. Úsalo en una lección con `{ tipo: 'MiBloque', titulo: '…', texto: '…' }`.

`ctx` trae la guía, el módulo y la lección actuales, por si el bloque los necesita.

## Lo que se guarda en el navegador

El progreso (`pf-guide-progress`), el panel de práctica abierto o cerrado (`pf-lab-open`), el idioma (`pf-lang`) y el tema (`pf-theme-fusion`). Los dos últimos son los mismos que usa la portada, así que se mantienen al pasar de una a otra.

## Pendiente para más adelante

Las direcciones con `#` funcionan en local y en Vercel sin configurar nada, pero Google indexa peor cada lección por separado. Cuando quieras posicionar las lecciones, el cambio está aislado en `js/guias/nucleo/router.js` más una regla de reescritura en `vercel.json`.
