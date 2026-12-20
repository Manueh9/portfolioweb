/* PLANTILLA DE GUÍA
   1. Copia esta carpeta entera y llámala como el id de la guía (p. ej. "azure").
   2. Rellena este fichero.
   3. Añade la guía en guias/contenido/registro.js.
   Esta carpeta no aparece en la web porque no está en el registro. */
export default {
  id: 'plantilla',                    // igual que el nombre de la carpeta; sin espacios ni tildes
  nombre: 'Plantilla',                // nombre corto: sale en la tarjeta y en grande en el temario
  icono: 'devicon-csharp-plain',      // clase de https://devicon.dev …
  // imagen: 'imagenes/logo.svg',     // … o un icono propio dentro de esta carpeta (quita "icono")
  area: 'lenguajes',                  // lenguajes · datos · herramientas · infra (filtros del catálogo)
  estado: 'preparacion',              // 'preparacion' = se ve el temario pero no se entra a las lecciones
                                      // 'publicado'   = se puede entrar a las lecciones con publicada: true
  lenguaje: 'csharp',                 // lenguaje por defecto de los bloques de código:
                                      // csharp · sql · bash · dockerfile · yaml · texto
  nivel: { es: 'Desde cero', en: 'Beginner' },
  titulo: { es: 'Título largo de la guía', en: 'Long guide title' },
  descripcion: {
    es: 'Una o dos frases sobre lo que vas a aprender.',
    en: 'One or two sentences about what you will learn.'
  },
  modulos: [
    { id: 'm1', titulo: { es: 'Primer módulo', en: 'First module' }, lecciones: [
      // el fichero de esta lección es lecciones/m1-l1.es.js (y, si quieres, m1-l1.en.js)
      { id: 'l1', titulo: { es: 'Todos los bloques', en: 'Every block' }, minutos: 10, publicada: true },
      // sin "publicada": sale en el temario como pendiente y no se intenta cargar
      { id: 'l2', titulo: { es: 'Lección por escribir', en: 'Lesson to write' }, minutos: 8 }
    ]},
    { id: 'm2', titulo: { es: 'Segundo módulo', en: 'Second module' }, lecciones: [
      { id: 'l1', titulo: { es: 'Otra lección', en: 'Another lesson' }, minutos: 12 }
    ]}
  ]
};
