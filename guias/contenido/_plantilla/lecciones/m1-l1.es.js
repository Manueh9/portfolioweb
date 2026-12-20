/* PLANTILLA DE LECCIÓN — un ejemplo de cada bloque. Copia el que necesites.
   Nombre del fichero: <módulo>-<lección>.<idioma>.js  →  m1-l1.es.js · m1-l1.en.js
   Si falta la versión en inglés, la web enseña la española con un aviso.

   Reglas rápidas
   · "tipo" es el nombre del componente que pinta el bloque (js/guias/componentes/leccion/<Tipo>.js).
   · Los textos largos (texto, enunciado, explicacion, nota, pregunta, resumen) admiten HTML
     básico: <strong>, <em>, <code>, <a href="…">. Los títulos y el código se escapan solos.
   · El código va entre comillas invertidas `…` y puedes indentarlo: la sangría común se quita.
     Dentro del código no escribas ` ni ${ (si te hace falta: \` y \${).
   · Los "id" de los ejercicios tienen que ser distintos dentro de la misma lección. */
export default {
  /* frase que sale bajo el título de la lección */
  entradilla: 'Una frase que cuenta qué vas a aprender en esta lección.',

  /* columna central */
  teoria: [
    { tipo: 'Parrafo', texto: 'Un párrafo normal. Admite <strong>negrita</strong>, <em>cursiva</em> y <code>código en línea</code>.' },

    /* el id sirve para enlazar a esta parte: <a href="#ejemplos" data-scroll="ejemplos">…</a> */
    { tipo: 'Titulo', id: 'ejemplos', texto: 'Un título de sección' },

    /* archivo y salida son opcionales; lenguaje solo si es distinto del de la guía */
    { tipo: 'Codigo', archivo: 'Program.cs', codigo: `
      var saludo = "Hola";
      Console.WriteLine($"{saludo}, mundo");
    `, salida: 'Hola, mundo' },

    { tipo: 'Codigo', archivo: 'consulta.sql', lenguaje: 'sql', codigo: `
      SELECT Nombre, COUNT(*) AS Pedidos
      FROM Clientes
      GROUP BY Nombre;
    ` },

    /* estado de las variables antes y después de una línea; true marca la fila que cambia */
    { tipo: 'Tablero', ejecuta: 'contador = contador + 1;',
      antes:   [['contador', 'int', '0']],
      despues: [['contador', 'int', '1', true]] },

    /* tabla general: columnaDestacada se pinta como etiqueta, columnasCodigo como código */
    { tipo: 'Tabla', columnas: ['Tipo', 'Para qué', 'Ejemplo'], columnaDestacada: 0, columnasCodigo: [2], filas: [
      ['int', 'Números enteros', '42'],
      ['string', 'Texto', '"Hola"']
    ]},

    /* cómo no / cómo sí; error y nota son opcionales */
    { tipo: 'Comparacion', titulo: 'Título de la comparación',
      mal:  { codigo: 'int n = "5";', error: 'error CS0029: Cannot implicitly convert type…' },
      bien: { codigo: 'int n = int.Parse("5");', nota: 'Por qué esta forma es la buena.' } },

    /* imagen guardada en la carpeta imagenes/ de la guía; pie opcional */
    { tipo: 'Imagen', src: 'imagenes/ejemplo.svg', alt: 'Del código al programa pasando por el compilador', pie: 'Pie de foto opcional.' },

    { tipo: 'Consejo', texto: 'Un consejo o aviso que quieres que destaque.' }
  ],

  /* panel de la derecha, pestaña "Practica" */
  practica: [
    /* huecos para rellenar: "__" marca el hueco; la primera respuesta es la de "Ver solución" */
    { tipo: 'Completar', id: 'p1', titulo: 'Completa el código', enunciado: 'Escribe el tipo que falta.', lineas: [
      { codigo: '__ edad = 30;', respuestas: ['int', 'var'] },
      { codigo: '__ nombre = "Ana";', respuestas: ['string', 'var'] }
    ]},

    /* ¿qué imprime? */
    { tipo: 'Salida', id: 'p2', titulo: '¿Qué imprime?', codigo: `
      Console.WriteLine(10 % 3);
    `, respuestas: ['1'], explicacion: '<code>%</code> devuelve el resto de la división.' },

    /* test: correcta es la posición de la buena empezando en 0.
       Las opciones se pintan como código; para texto normal añade opcionesTexto: true */
    { tipo: 'Test', id: 'p3', pregunta: '¿Qué tipo usarías para guardar un precio?',
      opciones: ['double', 'decimal', 'int'], correcta: 1,
      explicacion: '<code>decimal</code> guarda decimales exactos.' },

    { tipo: 'Test', id: 'p4', pregunta: '¿Qué hace el compilador con un error de tipos?', opcionesTexto: true,
      opciones: ['Lo corrige solo', 'No deja compilar', 'Lo ignora'], correcta: 1,
      explicacion: 'Te avisa antes de ejecutar nada.' }
  ],

  /* pestaña "Resumen": una frase por punto */
  resumen: [
    'Primera idea clave de la lección.',
    'Segunda idea, con <code>código</code> si hace falta.'
  ],

  /* pestaña "Chuleta": código corto y qué es (lenguaje opcional por línea) */
  chuleta: [
    { codigo: 'int n = 5;', texto: 'entero' },
    { codigo: 'SELECT * FROM T', texto: 'todas las columnas', lenguaje: 'sql' }
  ]
};
