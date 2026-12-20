/* { tipo:'Tablero', ejecuta, antes, despues, lenguaje? }
   Estado de la memoria antes y después de ejecutar una línea.
   Cada fila: [nombre, tipo, valor] y, si cambia, un cuarto valor true: ['edad', 'int', '31', true] */
import { esc } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

const tabla = (filas, etiqueta) => `<div class="board-side"><p class="board-l">${etiqueta}</p>
  <table class="board-t"><thead><tr><th>${t('variable')}</th><th>${t('type')}</th><th>${t('value')}</th></tr></thead>
  <tbody>${filas.map(([n, ty, v, cambia]) => `<tr class="${cambia ? 'is-changed' : ''}"><td><code>${esc(n)}</code></td><td>${esc(ty)}</td><td><code>${esc(v)}</code></td></tr>`).join('')}</tbody></table></div>`;

export default function Tablero({ ejecuta, antes, despues, lenguaje = 'csharp' }){
  return `<div class="board-wrap"><div class="board">${tabla(antes, t('before'))}
    <div class="board-step"><span class="board-runs">${t('runs')}</span><code>${resaltar(ejecuta, lenguaje)}</code><span class="board-arrow" aria-hidden="true"></span></div>
    ${tabla(despues, t('after'))}</div></div>`;
}
