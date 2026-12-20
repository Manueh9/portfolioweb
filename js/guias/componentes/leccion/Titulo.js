/* { tipo:'Titulo', id, texto } — el id sirve para enlazar a esa parte de la lección */
import { esc } from '../../nucleo/util.js';
export default function Titulo({ id, texto }){
  return `<h2 class="lh"${id ? ` id="${esc(id)}"` : ''}>${esc(texto)}</h2>`;
}
