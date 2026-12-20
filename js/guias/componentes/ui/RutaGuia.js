/* Índice de la izquierda en la lección: la guía como una línea con sus paradas */
import { esc, pad2 } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { HECHAS } from '../../nucleo/estado.js';
import { estadisticas, estadisticasModulo, claveLeccion, enlaceGuia, enlaceLeccion } from '../../nucleo/modelo.js';
import { IconoGuia, BarraProgreso } from './piezas.js';

export default function RutaGuia(c, m, clave){
  const s = estadisticas(c);
  const modulos = c.modulos.map((mm, i) => {
    const ms = estadisticasModulo(c, mm), actual = mm === m;
    const lecciones = mm.lecciones.map(x => { const k = claveLeccion(c, mm, x), ahora = k === clave;
      return `<li><a class="rt-l${ahora ? ' is-now' : ''}${HECHAS.has(k) ? ' is-done' : ''}" href="${enlaceLeccion(c, mm, x)}"${ahora ? ' aria-current="page"' : ''}><span class="rt-stop" aria-hidden="true"></span><span class="rt-lt">${esc(L(x.titulo))}</span></a></li>`; }).join('');
    return `<li class="rt-m${actual ? ' is-cur' : ''}${ms.hechas === ms.total ? ' is-done' : ''}">
      <details${actual ? ' open' : ''}><summary><span class="rt-dot">${pad2(i + 1)}</span><span class="rt-mt">${esc(L(mm.titulo))}</span><span class="rt-mc">${ms.hechas}/${ms.total}</span></summary>
      <ol class="rt-ls">${lecciones}</ol></details></li>`;
  }).join('');
  return `<nav class="ll-route" aria-label="${t('route')}">
    <a class="rt-guide" href="${enlaceGuia(c)}"><span class="ico-tile rt-ico">${IconoGuia(c)}</span><span><span class="rt-name">${esc(L(c.titulo))}</span><span class="rt-pct">${t('pctDone')(s.pct)}</span></span></a>
    ${BarraProgreso(s.pct)}
    <ol class="rt">${modulos}</ol>
  </nav>`;
}
