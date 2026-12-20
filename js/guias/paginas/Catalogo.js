/* Página principal de /guias: buscador, filtros por área, cuadrícula de guías y ficha de la seleccionada */
import { esc, prefiereMenosMovimiento } from '../nucleo/util.js';
import { L, t } from '../nucleo/i18n.js';
import { GUIAS, AREAS, guiaPorId, estadisticas, publicado, siguiente, enlaceLeccion } from '../nucleo/modelo.js';
import TarjetaGuia from '../componentes/ui/TarjetaGuia.js';
import FichaGuia from '../componentes/ui/FichaGuia.js';
import { BarraProgreso } from '../componentes/ui/piezas.js';

/* estado de la página (se mantiene al volver desde una guía) */
let area = 'todas', busqueda = '', seleccionado = (GUIAS.find(publicado) || GUIAS[0] || {}).id;

const coincide = c => (area === 'todas' || c.area === area)
  && (!busqueda || `${c.nombre} ${L(c.titulo)} ${L(c.descripcion)}`.toLowerCase().includes(busqueda.toLowerCase()));

function tarjetas(){
  const lista = GUIAS.filter(coincide);
  return lista.length ? lista.map(c => TarjetaGuia(c, c.id === seleccionado)).join('') : `<li class="ht-empty">${t('noResults')}</li>`;
}
function refrescar(){
  const ht = document.getElementById('hts'), hp = document.getElementById('hp');
  if(ht) ht.innerHTML = tarjetas();
  if(hp) hp.innerHTML = FichaGuia(guiaPorId(seleccionado));
}
function corregirSeleccion(){ const primero = GUIAS.find(coincide); if(primero && !coincide(guiaPorId(seleccionado))) seleccionado = primero.id; }

export default {
  nombre:'catalogo',
  titulo:() => t('guides'),
  render(){
    /* sin guías en guias/contenido/registro.js */
    if(!GUIAS.length) return `<section class="band band-purple lab-hub"><div class="wrap">
      <div class="lh-head"><h1 class="lh-title">${t('guides')}</h1><p class="lh-intro">${t('hubIntro')}</p></div>
      <div class="hub-vacio"><p class="hv-t">${t('emptyTitle')}</p><p>${t('emptyText')}</p></div>
    </div></section>`;
    const filtros = ['todas', ...Object.keys(AREAS)].map(a => {
      const n = a === 'todas' ? GUIAS.length : GUIAS.filter(c => c.area === a).length;
      return n ? `<button type="button" class="hf" data-area="${a}" aria-pressed="${area === a}">${a === 'todas' ? t('all') : esc(L(AREAS[a]))}<span>${n}</span></button>` : '';
    }).join('');
    const empezado = GUIAS.find(c => publicado(c) && estadisticas(c).hechas > 0), sig = empezado && siguiente(empezado);
    return `
    <section class="band band-purple lab-hub"><div class="wrap">
      <div class="lh-head"><h1 class="lh-title">${t('guides')}</h1><p class="lh-intro">${t('hubIntro')}</p></div>
      <div class="lh-tools">
        <label class="search"><span class="sr">${t('search')}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="hubq" placeholder="${t('search')}" value="${esc(busqueda)}" autocomplete="off"></label>
        <div class="hfs" role="group">${filtros}</div>
      </div>
      <div class="lh-grid"><ul class="hts" id="hts">${tarjetas()}</ul><aside class="hp" id="hp" aria-live="polite">${FichaGuia(guiaPorId(seleccionado))}</aside></div>
    </div></section>
    ${empezado ? `<section class="band band-deep lh-cont"><div class="wrap lh-cont-in"><p class="lhc-k">${t('pickUp')}</p><p class="lhc-t">${esc(empezado.nombre)}: ${esc(L(sig.l.titulo))}</p>${BarraProgreso(estadisticas(empezado).pct)}<a class="btn btn-pop" href="${enlaceLeccion(sig.c, sig.m, sig.l)}">${t('cont')}</a></div></section>` : ''}`;
  }
};

/* eventos de la página (delegados: sirven aunque se vuelva a pintar) */
document.addEventListener('click', e => {
  const f = e.target.closest('[data-area]');
  if(f){
    area = f.dataset.area;
    document.querySelectorAll('[data-area]').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === area));
    corregirSeleccion(); refrescar(); return;
  }
  const tarjeta = e.target.closest('[data-hubsel]');
  if(tarjeta){
    seleccionado = tarjeta.dataset.hubsel; refrescar();
    const hp = document.getElementById('hp');
    if(hp && innerWidth < 1000) hp.scrollIntoView({ behavior:prefiereMenosMovimiento() ? 'auto' : 'smooth', block:'nearest' });
  }
});
document.addEventListener('input', e => {
  if(e.target.id !== 'hubq') return;
  busqueda = e.target.value; corregirSeleccion(); refrescar();
});
