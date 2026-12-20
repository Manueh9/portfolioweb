/* Enlaces a la lección anterior y siguiente */
import { esc } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { enlaceLeccion } from '../../nucleo/modelo.js';

const enlace = (x, dir) => x ? `<a class="lp lp-${dir}" href="${enlaceLeccion(x.c, x.m, x.l)}"><span class="lp-k">${dir === 'prev' ? '← ' + t('prev') : t('next') + ' →'}</span><span class="lp-t">${esc(L(x.l.titulo))}</span></a>` : '<span></span>';
export default function Paginador({ anterior, siguiente }){
  return `<nav class="ll-pager">${enlace(anterior, 'prev')}${enlace(siguiente, 'next')}</nav>`;
}
