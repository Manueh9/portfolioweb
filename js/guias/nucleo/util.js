/* Utilidades pequeñas que usan todos los módulos */

/* localStorage puede fallar (modo privado, bloqueos): nunca rompe la página */
export const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }
};

/* escapa texto plano para meterlo en HTML (títulos, nombres…) */
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* quita los saltos de línea del principio/final y la sangría común:
   así el código de las lecciones se puede escribir indentado dentro de `…` */
export function limpiarCodigo(codigo){
  const lineas = String(codigo).replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  const sangrias = lineas.filter(l => l.trim()).map(l => l.match(/^ */)[0].length);
  const min = sangrias.length ? Math.min(...sangrias) : 0;
  return lineas.map(l => l.slice(min)).join('\n');
}

export const pad2 = n => String(n).padStart(2, '0');
export const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : `${m} min`;
export const prefiereMenosMovimiento = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
