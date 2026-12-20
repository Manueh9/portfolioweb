/* Idioma: textos de la interfaz en español e inglés y traducción de los elementos con data-en. */
const ROOT = document.documentElement;
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lang = (function(){ try{ return localStorage.getItem('pf-lang') || 'es'; }catch(e){ return 'es'; } })();
function L(v){ return (v && typeof v === 'object' && !Array.isArray(v) && ('es' in v)) ? (v[lang] || v.es) : v; }

const UI = {
  es:{ featured:'Destacado', viewProject:'Ver proyecto ↗', details:'Ver detalle', code:'Código ↗', viewCourse:'Ver curso ↗',
       hFeatures:'Características', hStack:'Stack', hSkills:'Aptitudes', hResp:'Responsabilidades', hTech:'Tecnologías',
       credId:'ID de credencial', idLabel:'ID', more:'Más proyectos en camino', close:'Cerrar', copied:'Copiado al portapapeles',
       theme:'Cambiar tema', langLabel:'Cambiar idioma a inglés' },
  en:{ featured:'Featured', viewProject:'View project ↗', details:'Details', code:'Code ↗', viewCourse:'View course ↗',
       hFeatures:'Features', hStack:'Stack', hSkills:'Skills', hResp:'Responsibilities', hTech:'Tech',
       credId:'Credential ID', idLabel:'ID', more:'More projects coming', close:'Close', copied:'Copied to clipboard',
       theme:'Toggle theme', langLabel:'Switch language to Spanish' }
};
function u(k){ return (UI[lang] && UI[lang][k]) || UI.es[k] || k; }

function applyI18n(l){
  document.querySelectorAll('[data-en]').forEach(el => {
    if(el.dataset.esOrig === undefined) el.dataset.esOrig = el.textContent;
    el.textContent = (l === 'en') ? el.getAttribute('data-en') : el.dataset.esOrig;
  });
  document.querySelectorAll('[data-en-aria]').forEach(el => {
    if(el.dataset.esAria === undefined) el.dataset.esAria = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', (l === 'en') ? el.getAttribute('data-en-aria') : el.dataset.esAria);
  });
}

/* textos de las secciones dibujadas con JavaScript */
const MONTHS = {ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,oct:9,nov:10,dic:11};
const CERT_SHORT = ['LFD121', 'Agile', 'Google IA'];
const TXT = {
  job:{es:'Trabajo',en:'Work'}, proj:{es:'Proyectos',en:'Projects'}, cert:{es:'Certificaciones',en:'Certifications'},
  now:{es:'hoy',en:'today'}, at:{es:'en',en:'at'}, all:{es:'Todas',en:'All'},
  uses:{es:'Dónde la uso',en:'Where I use it'}, group:{es:'Del mismo grupo',en:'Same group'},
  kProj:{es:'Proyecto',en:'Project'}, kJob:{es:'Trabajo',en:'Work'}, kEdu:{es:'Formación',en:'Education'}
};
