/* Catálogo de bloques de lección: el "tipo" de cada bloque es el nombre del componente que lo pinta.
   Para crear un bloque nuevo: añade su fichero aquí al lado y regístralo en BLOQUES. */
import Parrafo from './Parrafo.js';
import Titulo from './Titulo.js';
import Codigo from './Codigo.js';
import Tablero from './Tablero.js';
import Tabla from './Tabla.js';
import Comparacion from './Comparacion.js';
import Consejo from './Consejo.js';
import Imagen from './Imagen.js';
import Completar from './Completar.js';
import Salida from './Salida.js';
import Test from './Test.js';
import Resumen from './Resumen.js';
import Chuleta from './Chuleta.js';
import { esc } from '../../nucleo/util.js';

export const BLOQUES = { Parrafo, Titulo, Codigo, Tablero, Tabla, Comparacion, Consejo, Imagen, Completar, Salida, Test };
export { Resumen, Chuleta };

/* pinta una lista de bloques; si un tipo no existe lo avisa en pantalla (útil mientras escribes) */
export function pintarBloques(lista = [], ctx){
  const cuenta = { ejercicio:0, test:0 };
  return lista.map(b => {
    const C = BLOQUES[b.tipo];
    if(!C) return `<p class="aviso-bloque">Bloque desconocido: <code>${esc(b.tipo)}</code></p>`;
    const numero = b.tipo === 'Test' ? ++cuenta.test : (b.tipo === 'Completar' || b.tipo === 'Salida') ? ++cuenta.ejercicio : 0;
    /* el lenguaje de código por defecto es el de la guía (guia.lenguaje) */
    return C({ lenguaje:ctx.guia.lenguaje, ...b }, { ...ctx, numero });
  }).join('');
}
