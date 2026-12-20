/* Ficha oscura del catálogo con la guía seleccionada */
import { esc, fmtMin, pad2 } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { AREAS, estadisticas, publicado, siguiente, enlaceGuia, enlaceLeccion } from '../../nucleo/modelo.js';
import { IconoGuia, Anillo } from './piezas.js';

export default function FichaGuia(c){
  if(!c) return '';
  const s = estadisticas(c), sig = siguiente(c);
  return `
    <div class="hp-head"><span class="ico-tile hp-ico">${IconoGuia(c)}</span><div><p class="hp-area">${esc(L(AREAS[c.area]))}</p><h2 class="hp-name">${esc(L(c.titulo))}</h2></div></div>
    <p class="hp-desc">${L(c.descripcion)}</p>
    <div class="hp-stats"><div class="hp-ring">${Anillo(s.pct, 74, 8)}<span>${s.pct}%</span></div>
      <dl><div><dt>${t('modules')}</dt><dd>${s.modulos}</dd></div><div><dt>${t('lessons')}</dt><dd>${s.lecciones}</dd></div><div><dt>${t('duration')}</dt><dd>${fmtMin(s.minutos)}</dd></div></dl></div>
    <ol class="hp-mods">${c.modulos.map((m, i) => `<li><span>${pad2(i + 1)}</span>${esc(L(m.titulo))}</li>`).join('')}</ol>
    <div class="hp-act">${publicado(c) ? `<a class="btn btn-pop" href="${enlaceLeccion(sig.c, sig.m, sig.l)}">${s.hechas ? t('cont') : t('start')}</a>` : `<span class="badge badge-soon">${t('soon')}</span>`}<a class="btn btn-line" href="${enlaceGuia(c)}">${t('syllabus')}</a></div>`;
}
