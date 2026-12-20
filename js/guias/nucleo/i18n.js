/* Idioma: textos de la interfaz en ES/EN y cambio de idioma.
   El contenido de las guías trae sus propias traducciones (ver guias/contenido). */
import { store } from './util.js';

export let lang = store.get('pf-lang') === 'en' ? 'en' : 'es';

/* devuelve el texto en el idioma actual de un objeto { es, en } (o el valor tal cual) */
export const L = v => (v && typeof v === 'object' && !Array.isArray(v) && ('es' in v)) ? (v[lang] || v.es) : v;

const UI = {
  es:{ guides:'Guías', module:'Módulo', modules:'módulos', lessons:'lecciones', lesson:'Lección', min:'min',
    start:'Empezar', cont:'Continuar', live:'Disponible', soon:'En preparación', syllabus:'Temario', progress:'Progreso',
    markDone:'Marcar como completada', isDone:'Lección completada', prev:'Anterior', next:'Siguiente',
    practice:'Practica', summary:'Resumen', cheat:'Chuleta', exercise:'Ejercicio', quiz:'Test', check:'Comprobar', solution:'Ver solución',
    correct:'Correcto.', allCorrect:'Todo correcto.', someWrong:(n, t) => `${n} de ${t} bien. Revisa las casillas marcadas.`,
    wrongPredict:'No es eso. Vuelve a leer el código con calma.', wrongQuiz:'No es esa.', output:'Salida', before:'Antes', after:'Después', runs:'Se ejecuta',
    variable:'Variable', type:'Tipo', value:'Valor', bad:'Así no', good:'Así sí', tip:'Consejo',
    copy:'Copiar', copied:'Copiado', notWritten:'Esta lección aún no está escrita.', notWrittenHint:'Mientras tanto, puedes seguir con otra lección de la guía:',
    soonGuide:'Esta guía está en preparación. Este es el temario previsto.', pickUp:'Sigue donde lo dejaste', all:'Todas', level:'Nivel',
    of:'de', pctDone:p => `${p} % completado`, contents:'Índice', answer:'Tu respuesta', theory:'Teoría', duration:'Duración',
    theme:'Cambiar tema', langLabel:'Cambiar idioma a inglés', close:'Cerrar', search:'Buscar guía', noResults:'Ninguna guía coincide con tu búsqueda.', emptyTitle:'Todavía no hay guías.', emptyText:'La primera está en camino.',
    hubIntro:'Recorridos por módulos sobre las tecnologías con las que trabajo, escritos mientras las aprendo a fondo: teoría muy visual, ejemplos que puedes copiar, ejercicios interactivos y un resumen al final de cada lección.',
    openPanel:'Desplegar el panel de práctica', closePanel:'Plegar el panel de práctica', route:'Ruta de la guía',
    loading:'Cargando la lección…', loadError:'No se ha podido cargar esta lección.', notTranslated:'Esta lección aún no está traducida al inglés: se muestra en español.',
    notFound:'Esta página no existe.', backToGuides:'Volver a las guías' },
  en:{ guides:'Guides', module:'Module', modules:'modules', lessons:'lessons', lesson:'Lesson', min:'min',
    start:'Start', cont:'Continue', live:'Available', soon:'In progress', syllabus:'Syllabus', progress:'Progress',
    markDone:'Mark as completed', isDone:'Lesson completed', prev:'Previous', next:'Next',
    practice:'Practice', summary:'Summary', cheat:'Cheat sheet', exercise:'Exercise', quiz:'Quiz', check:'Check', solution:'Show solution',
    correct:'Correct.', allCorrect:'All correct.', someWrong:(n, t) => `${n} of ${t} right. Check the marked boxes.`,
    wrongPredict:'Not quite. Read the code again slowly.', wrongQuiz:'Not that one.', output:'Output', before:'Before', after:'After', runs:'Runs',
    variable:'Variable', type:'Type', value:'Value', bad:'Not like this', good:'Like this', tip:'Tip',
    copy:'Copy', copied:'Copied', notWritten:'This lesson has not been written yet.', notWrittenHint:'Meanwhile, you can carry on with another lesson of the guide:',
    soonGuide:'This guide is in progress. This is the planned syllabus.', pickUp:'Pick up where you left off', all:'All', level:'Level',
    of:'of', pctDone:p => `${p}% complete`, contents:'Contents', answer:'Your answer', theory:'Theory', duration:'Length',
    theme:'Toggle theme', langLabel:'Switch language to Spanish', close:'Close', search:'Search guides', noResults:'No guide matches your search.', emptyTitle:'No guides yet.', emptyText:'The first one is on its way.',
    hubIntro:'Module-by-module walkthroughs of the technologies I work with, written while I learn them in depth: very visual theory, examples you can copy, interactive exercises and a summary at the end of every lesson.',
    openPanel:'Show the practice panel', closePanel:'Hide the practice panel', route:'Guide route',
    loading:'Loading the lesson…', loadError:'This lesson could not be loaded.', notTranslated:'This lesson has not been translated into English yet: showing it in Spanish.',
    notFound:'This page does not exist.', backToGuides:'Back to guides' }
};
export const t = k => (UI[lang][k] !== undefined ? UI[lang][k] : UI.es[k]);

/* textos fijos del HTML: <a data-en="Home">Inicio</a> */
function aplicarTextosFijos(){
  document.querySelectorAll('[data-en]').forEach(el => {
    if(el.dataset.es === undefined) el.dataset.es = el.textContent;
    el.textContent = lang === 'en' ? el.dataset.en : el.dataset.es;
  });
}

const avisos = [];
export const alCambiarIdioma = fn => avisos.push(fn);

export function setLang(nuevo){
  lang = nuevo === 'en' ? 'en' : 'es';
  store.set('pf-lang', lang);
  document.documentElement.lang = lang;
  const btn = document.getElementById('langbtn');
  if(btn){ btn.textContent = lang === 'es' ? 'EN' : 'ES'; btn.setAttribute('aria-label', t('langLabel')); }
  aplicarTextosFijos();
  avisos.forEach(fn => fn(lang));
}

export function iniciarIdioma(){
  document.getElementById('langbtn').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));
  setLang(lang);
}
