/* Portada morada del temario: icono, nombre en grande y tarjeta de progreso */
import { esc, fmtMin } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { estadisticas, publicado, siguiente, enlaceLeccion } from '../../nucleo/modelo.js';
import { IconoGuia, BarraProgreso } from './piezas.js';

export default function CabeceraGuia(c){
  const s = estadisticas(c), sig = siguiente(c);
  return `<section class="band band-purple c-hero"><div class="wrap">
    <nav class="crumbs" aria-label="Migas"><a href="#/">${t('guides')}</a><span aria-hidden="true">/</span><span>${esc(c.nombre)}</span></nav>
    <div class="c-grid">
      <div>
        <div class="c-row"><span class="ico-tile c-ico">${IconoGuia(c)}</span><h1 class="mega2">${esc(c.nombre)}</h1></div>
        <p class="c-title">${esc(L(c.titulo))}</p>
        <p class="c-desc">${L(c.descripcion)}</p>
      </div>
      <aside class="c-card">
        <p class="c-card-k">${t('progress')}</p>
        <p class="c-pct">${s.pct}<span>%</span></p>
        ${BarraProgreso(s.pct)}
        <dl class="c-facts"><div><dt>${t('modules')}</dt><dd>${s.modulos}</dd></div><div><dt>${t('lessons')}</dt><dd>${s.lecciones}</dd></div><div><dt>${t('duration')}</dt><dd>${fmtMin(s.minutos)}</dd></div><div><dt>${t('level')}</dt><dd>${esc(L(c.nivel))}</dd></div></dl>
        ${publicado(c) ? `<a class="btn btn-pop c-cta" href="${enlaceLeccion(sig.c, sig.m, sig.l)}">${s.hechas ? t('cont') : t('start')}: ${esc(L(sig.l.titulo))}</a>` : `<span class="badge badge-soon">${t('soon')}</span>`}
      </aside>
    </div>
  </div></section>`;
}
