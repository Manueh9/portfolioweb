/* Rutas con # (funcionan igual en local y en Vercel, sin configurar nada):
   #/                     → catálogo
   #/g/<guia>             → temario de la guía
   #/g/<guia>/<m1-l2>     → lección */
import { t } from './i18n.js';

let rutas = [], turno = 0, ultimaRuta = '';

export function definirRutas(lista){ rutas = lista; }

export async function pintar({ mantenerScroll = false } = {}){
  const app = document.getElementById('app');
  const ruta = location.hash.replace(/^#/, '') || '/';
  const coincidencia = rutas.map(r => ({ r, m:ruta.match(r.patron) })).find(x => x.m);
  const miTurno = ++turno;
  if(!coincidencia){
    app.innerHTML = `<section class="vacio wrap"><p>${t('notFound')}</p><a class="btn btn-purple" href="#/">${t('backToGuides')}</a></section>`;
    return;
  }
  const { r, m } = coincidencia;
  const params = r.params ? r.params(m) : {};
  /* si la página tarda (p. ej. cargando una lección), se avisa en vez de dejar la anterior */
  const aviso = setTimeout(() => { if(miTurno === turno) app.innerHTML = `<p class="cargando">${t('loading')}</p>`; }, 250);
  const html = await r.pagina.render(params);
  clearTimeout(aviso);
  if(miTurno !== turno) return;               /* llegó otra navegación mientras cargaba */
  app.innerHTML = html;
  document.documentElement.dataset.vista = r.pagina.nombre;
  document.title = `${r.pagina.titulo ? r.pagina.titulo(params) : t('guides')} — manuelgr.dev`;
  if(!mantenerScroll && ruta !== ultimaRuta) window.scrollTo(0, 0);
  ultimaRuta = ruta;
  if(r.pagina.montar) r.pagina.montar(params);
}

export function iniciarRouter(){
  window.addEventListener('hashchange', () => pintar());
  pintar();
}
