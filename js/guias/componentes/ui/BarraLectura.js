/* Barra fija bajo la cabecera: guía, lecciones del módulo, % de teoría leída y botón de índice */
import { esc } from '../../nucleo/util.js';
import { L, t } from '../../nucleo/i18n.js';
import { HECHAS } from '../../nucleo/estado.js';
import { claveLeccion, enlaceGuia, enlaceLeccion } from '../../nucleo/modelo.js';
import { IconoGuia } from './piezas.js';

export default function BarraLectura(c, m, mi, clave){
  const puntos = m.lecciones.map(x => { const k = claveLeccion(c, m, x);
    return `<a class="bdot${k === clave ? ' is-now' : ''}${HECHAS.has(k) ? ' is-done' : ''}" href="${enlaceLeccion(c, m, x)}" title="${esc(L(x.titulo))}"><span class="sr">${esc(L(x.titulo))}</span></a>`; }).join('');
  return `<div class="rbar"><div class="wrap rbar-in">
      <a class="rbar-c" href="${enlaceGuia(c)}"><span class="ico-tile rbar-ico">${IconoGuia(c)}</span><span>${esc(c.nombre)}<span class="rbar-m">${t('module')} ${mi + 1}: ${esc(L(m.titulo))}</span></span></a>
      <div class="bdots" aria-label="${t('module')} ${mi + 1}">${puntos}</div>
      <span class="rbar-read" id="readlabel">${t('theory')} 0%</span>
      <button type="button" class="rbar-btn" data-drawer aria-expanded="false" aria-controls="drawer">${t('contents')}</button>
    </div><div class="rbar-prog" role="progressbar" aria-label="${t('theory')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="readbar"><span id="readprog"></span></div></div>`;
}
