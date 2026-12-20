/* { tipo:'Test', id, pregunta, opciones:['int', 'double'], correcta:1, explicacion, lenguaje? }
   correcta: posición de la opción buena empezando en 0. Las opciones se pintan como código. */
import { esc } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

export default function Test({ id, pregunta, opciones, correcta, explicacion, lenguaje = 'csharp', opcionesTexto = false }, ctx){
  const op = o => opcionesTexto ? esc(o) : `<code>${resaltar(o, lenguaje)}</code>`;
  return `<div class="ex ex-quiz" id="ex-${esc(id)}" data-ok="${correcta}"><p class="ex-kind">${t('quiz')} ${ctx.numero}</p><h3 class="ex-t">${pregunta}</h3>
    <div class="qopts">${opciones.map((o, i) => `<button type="button" class="qopt" data-quiz="${esc(id)}" data-i="${i}"><span class="qletter" aria-hidden="true">${'ABCDEF'[i]}</span>${op(o)}</button>`).join('')}</div>
    <p class="ex-msg" aria-live="polite"></p>${explicacion ? `<p class="ex-why" hidden>${explicacion}</p>` : ''}</div>`;
}
