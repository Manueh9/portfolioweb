/* Índice lateral desplegable (tablet y móvil) con todo el temario */
import { esc, pad2 } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { HECHAS } from '../../nucleo/estado.js';
import { claveLeccion, enlaceLeccion } from '../../nucleo/modelo.js';

export default function Indice(c, clave){
  const lista = c.modulos.map((mm, i) => `<li><p class="dr-m"><span>${pad2(i + 1)}</span>${esc(L(mm.titulo))}</p><ol>${mm.lecciones.map(x => { const k = claveLeccion(c, mm, x);
    return `<li><a class="dr-l${k === clave ? ' is-now' : ''}${HECHAS.has(k) ? ' is-done' : ''}" href="${enlaceLeccion(c, mm, x)}">${esc(L(x.titulo))}</a></li>`; }).join('')}</ol></li>`).join('');
  return `<div class="drawer" id="drawer" hidden><div class="dr-panel" role="dialog" aria-modal="true" aria-label="${t('contents')}">
    <div class="dr-head"><p class="dr-c">${esc(L(c.titulo))}</p><button type="button" class="dr-x" data-drawer-close aria-label="${t('close')}">✕</button></div>
    <ol class="dr-list">${lista}</ol>
  </div></div>`;
}
