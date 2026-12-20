/* Piezas pequeñas reutilizadas en varias páginas */
import { esc } from '../../nucleo/util.js';
import { t } from '../../nucleo/i18n.js';
import { HECHAS } from '../../nucleo/estado.js';

/* icono de la guía: clase de Devicon (icono:'devicon-csharp-plain') o imagen propia (imagen:'imagenes/logo.svg') */
export function IconoGuia(c){
  if(c.imagen) return `<i class="ico-propio" aria-hidden="true"><img src="contenido/${esc(c.id)}/${esc(c.imagen)}" alt=""></i>`;
  return `<i class="${esc(c.icono)} colored" aria-hidden="true"></i>`;
}

export const BarraProgreso = pct => `<div class="pbar" role="img" aria-label="${t('pctDone')(pct)}"><span style="width:${pct}%"></span></div>`;

export function Anillo(pct, tam, grosor){
  const r = (tam - grosor) / 2, cir = 2 * Math.PI * r, off = cir * (1 - pct / 100), c = tam / 2;
  return `<svg class="ring" width="${tam}" height="${tam}" viewBox="0 0 ${tam} ${tam}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke-width="${grosor}" class="ring-bg"/><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke-width="${grosor}" class="ring-fg" stroke-linecap="round" stroke-dasharray="${cir.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/></svg>`;
}

const CSS_ESTADO = { hecha:'done', lista:'ready', borrador:'draft', pronto:'soon' };
export const IconoEstado = estado => `<span class="st-ic st-${CSS_ESTADO[estado]}" aria-hidden="true">${estado === 'hecha' ? '✓' : ''}</span>`;

export function BotonCompletar(clave){
  const hecha = HECHAS.has(clave);
  return `<button type="button" class="btn-done${hecha ? ' is-done' : ''}" data-done="${esc(clave)}" aria-pressed="${hecha}">${hecha ? '✓ ' + t('isDone') : t('markDone')}</button>`;
}
