/* { tipo:'Imagen', src, alt, pie? } — src relativo a la carpeta de la guía: 'imagenes/capas.webp' */
import { esc } from '../../nucleo/util.js';
export default function Imagen({ src, alt = '', pie }, ctx){
  const url = /^(https?:)?\/\//.test(src) ? src : `contenido/${ctx.guia.id}/${src}`;
  return `<figure class="fig-img"><img src="${esc(url)}" alt="${esc(alt)}" loading="lazy">${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;
}
