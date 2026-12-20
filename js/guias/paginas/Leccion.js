/* Página de lección: ruta de la guía a la izquierda, teoría en el centro y práctica plegable a la derecha */
import { esc } from '../nucleo/util.js';
import { L, t } from '../nucleo/i18n.js';
import { prefs, setPanelAbierto } from '../nucleo/estado.js';
import { guiaPorId, claveLeccion, vecinos, publicado, lecciones, enlaceGuia, enlaceLeccion, cargarLeccion } from '../nucleo/modelo.js';
import { pintarBloques } from '../componentes/leccion/index.js';
import BarraLectura from '../componentes/ui/BarraLectura.js';
import RutaGuia from '../componentes/ui/RutaGuia.js';
import PanelPractica from '../componentes/ui/PanelPractica.js';
import Indice from '../componentes/ui/Indice.js';
import Paginador from '../componentes/ui/Paginador.js';
import { BotonCompletar } from '../componentes/ui/piezas.js';

let pestana = 'practice';

function buscar({ guiaId, leccionId }){
  const c = guiaPorId(guiaId); if(!c) return null;
  const [mId, lId] = leccionId.split('-');
  const m = c.modulos.find(x => x.id === mId), l = m && m.lecciones.find(x => x.id === lId);
  return l ? { c, m, l, mi:c.modulos.indexOf(m), li:m.lecciones.indexOf(l) } : null;
}

/* lo que se ve cuando la lección aún no está escrita o la guía está en preparación */
function pendiente(c){
  const escrita = publicado(c) && lecciones(c).find(x => x.l.publicada);
  return `<div class="stub"><p class="stub-t">${t('notWritten')}</p>${escrita
    ? `<p>${t('notWrittenHint')}</p><a class="btn btn-purple" href="${enlaceLeccion(escrita.c, escrita.m, escrita.l)}">${esc(L(escrita.l.titulo))}</a>`
    : `<p><a class="btn btn-purple" href="${enlaceGuia(c)}">${t('syllabus')}</a></p>`}</div>`;
}
const error = (c, m, l) => `<div class="stub stub-error"><p class="stub-t">${t('loadError')}</p>
  <p><code>guias/contenido/${esc(c.id)}/lecciones/${esc(m.id)}-${esc(l.id)}.es.js</code></p></div>`;

export default {
  nombre:'leccion',
  titulo:p => { const x = buscar(p); return x ? `${L(x.l.titulo)} · ${x.c.nombre}` : t('guides'); },
  async render(params){
    const x = buscar(params);
    if(!x) return `<section class="vacio wrap"><p>${t('notFound')}</p><a class="btn btn-purple" href="#/">${t('backToGuides')}</a></section>`;
    const { c, m, l, mi, li } = x, clave = claveLeccion(c, m, l);
    const carga = publicado(c) ? await cargarLeccion(c, m, l) : { estado:'borrador' };
    const contenido = carga.estado === 'ok' ? carga.contenido : null;
    const ctx = { guia:c, modulo:m, leccion:l };
    const abierto = !!contenido && prefs.panelAbierto;

    const cuerpo = contenido
      ? `${carga.sinTraducir ? `<p class="sin-traducir">${t('notTranslated')}</p>` : ''}<div class="prose">${pintarBloques(contenido.teoria, ctx)}</div><div class="ll-done">${BotonCompletar(clave)}</div>`
      : carga.estado === 'error' ? error(c, m, l) : pendiente(c);

    return `${BarraLectura(c, m, mi, clave)}
    <div class="ll${contenido ? '' : ' ll-stub'}${abierto ? ' lab-open' : ''}">
      ${RutaGuia(c, m, clave)}
      <div class="ll-read">
        <nav class="crumbs crumbs-ink" aria-label="Migas"><a href="#/">${t('guides')}</a><span aria-hidden="true">/</span><a href="${enlaceGuia(c)}">${esc(c.nombre)}</a><span aria-hidden="true">/</span><span>${t('module')} ${mi + 1}: ${esc(L(m.titulo))}</span></nav>
        <div class="ll-head"><span class="ll-n">${mi + 1}.${li + 1}</span><div><h1 class="ll-title">${esc(L(l.titulo))}</h1>${contenido && contenido.entradilla ? `<p class="ll-lead">${contenido.entradilla}</p>` : ''}<p class="ll-meta"><span>${l.minutos} ${t('min')}</span></p></div></div>
        ${cuerpo}
        ${Paginador(vecinos(c, clave))}
      </div>
      ${contenido ? PanelPractica(contenido, ctx, { abierto, pestana }) : ''}
    </div>
    ${Indice(c, clave)}`;
  },
  montar(){
    document.body.style.overflow = '';
    alDesplazar();
    /* deja visible la lección actual dentro del índice de la izquierda */
    const ruta = document.querySelector('.ll-route'), ahora = ruta && ruta.querySelector('.rt-l.is-now');
    if(ruta && ahora) ruta.scrollTop = Math.max(0, ahora.getBoundingClientRect().top - ruta.getBoundingClientRect().top + ruta.scrollTop - ruta.clientHeight / 3);
  }
};

/* ---------- panel de práctica plegable ---------- */
function setPanel(abierto){
  setPanelAbierto(abierto);
  const ll = document.querySelector('.ll'), cuerpo = document.getElementById('lab-body'), boton = document.querySelector('[data-labtoggle]');
  if(ll) ll.classList.toggle('lab-open', abierto);
  if(cuerpo) cuerpo.hidden = !abierto;
  if(boton){
    const texto = abierto ? t('closePanel') : t('openPanel');
    boton.setAttribute('aria-expanded', abierto); boton.title = texto;
    const sr = boton.querySelector('.sr'); if(sr) sr.textContent = texto;
  }
  requestAnimationFrame(alDesplazar);
}

/* ---------- índice desplegable (tablet y móvil) ---------- */
function setIndice(abierto){
  const d = document.getElementById('drawer'), b = document.querySelector('[data-drawer]');
  if(!d) return;
  d.hidden = !abierto; if(b) b.setAttribute('aria-expanded', abierto);
  document.body.style.overflow = abierto ? 'hidden' : '';
  if(abierto){ const x = d.querySelector('.dr-x'); if(x) x.focus(); } else if(b) b.focus();
}

/* ---------- barra de lectura: se llena según avanzas por la teoría ---------- */
function alDesplazar(){
  const barra = document.getElementById('readprog'); if(!barra) return;
  const teoria = document.querySelector('.ll-read .prose') || document.querySelector('.ll-read');
  const r = teoria.getBoundingClientRect();
  const arriba = (document.querySelector('.rbar') || { getBoundingClientRect:() => ({ bottom:130 }) }).getBoundingClientRect().bottom;
  const recorrido = r.height - (innerHeight - arriba);
  const p = recorrido <= 0 ? (r.bottom <= innerHeight ? 1 : 0) : Math.max(0, Math.min(1, (arriba - r.top) / recorrido));
  const pct = Math.round(p * 100);
  barra.style.width = pct + '%';
  const caja = document.getElementById('readbar'); if(caja) caja.setAttribute('aria-valuenow', pct);
  const etiqueta = document.getElementById('readlabel');
  if(etiqueta){ etiqueta.textContent = pct >= 100 ? '✓ ' + t('theory') : `${t('theory')} ${pct}%`; etiqueta.classList.toggle('is-full', pct >= 100); }
}
window.addEventListener('scroll', alDesplazar, { passive:true });
window.addEventListener('resize', alDesplazar);

document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]');
  if(tab){
    const misma = tab.dataset.tab === pestana;
    pestana = tab.dataset.tab;
    document.querySelectorAll('.lab-tab').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === pestana));
    document.querySelectorAll('.lab-pane').forEach(p => { p.hidden = p.id !== 'pane-' + pestana; });
    if(!prefs.panelAbierto) setPanel(true);
    else if(misma && e.detail > 0 && innerWidth >= 1100) setPanel(false);   /* clic en la pestaña activa: pliega */
    return;
  }
  if(e.target.closest('[data-labtoggle]')){ setPanel(!prefs.panelAbierto); return; }
  if(e.target.closest('[data-drawer]')){ setIndice(true); return; }
  if(e.target.closest('[data-drawer-close]') || e.target.id === 'drawer'){ setIndice(false); return; }
  if(e.target.closest('.dr-l')) document.body.style.overflow = '';
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ const d = document.getElementById('drawer'); if(d && !d.hidden) setIndice(false); return; }
  const tab = e.target.closest && e.target.closest('.lab-tab');
  if(!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  const todas = [...document.querySelectorAll('.lab-tab')], i = todas.indexOf(tab);
  const otra = todas[(i + (e.key === 'ArrowRight' ? 1 : todas.length - 1)) % todas.length];
  otra.focus(); otra.click();
});
