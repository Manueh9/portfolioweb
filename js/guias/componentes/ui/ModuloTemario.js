/* Un módulo del temario: número grande, título y sus lecciones */
import { esc, pad2 } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { claveLeccion, estadoLeccion, estadisticasModulo, enlaceLeccion, publicado } from '../../nucleo/modelo.js';
import { IconoEstado } from './piezas.js';

export default function ModuloTemario(c, m, mi){
  const ms = estadisticasModulo(c, m);
  const filas = m.lecciones.map((l, li) => {
    const estado = estadoLeccion(c, { clave:claveLeccion(c, m, l), l });
    const dentro = `${IconoEstado(estado)}<span class="ls-n">${mi + 1}.${li + 1}</span><span class="ls-t">${esc(L(l.titulo))}</span><span class="ls-m">${l.minutos} ${t('min')}</span>`;
    return `<li>${publicado(c) ? `<a class="ls-row" href="${enlaceLeccion(c, m, l)}">${dentro}</a>` : `<span class="ls-row is-off">${dentro}</span>`}</li>`;
  }).join('');
  return `<li class="mod${ms.hechas === ms.total ? ' mod-done' : ''}">
    <div class="mod-n" aria-hidden="true">${pad2(mi + 1)}</div>
    <div class="mod-b">
      <div class="mod-h"><h3>${esc(L(m.titulo))}</h3><span class="mod-c">${ms.hechas} ${t('of')} ${ms.total}</span></div>
      <ol class="ls">${filas}</ol>
    </div>
  </li>`;
}
