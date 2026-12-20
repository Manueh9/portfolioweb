/* { tipo:'Tabla', columnas, filas, columnasCodigo?, columnaDestacada? }
   columnasCodigo: índices de las columnas que son código, p. ej. [0, 3]
   columnaDestacada: índice de la columna que se pinta como etiqueta morada (p. ej. 0 para el nombre del tipo) */
import { esc } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';

export default function Tabla({ columnas, filas, columnasCodigo = [], columnaDestacada, lenguaje = 'csharp' }){
  const celda = (v, i) => i === columnaDestacada ? `<code class="ty">${esc(v)}</code>`
    : columnasCodigo.includes(i) ? `<code>${resaltar(String(v), lenguaje)}</code>` : esc(v);
  return `<div class="types-wrap"><table class="types">
    <thead><tr>${columnas.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${filas.map(f => `<tr>${f.map((v, i) => `<td>${celda(v, i)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}
