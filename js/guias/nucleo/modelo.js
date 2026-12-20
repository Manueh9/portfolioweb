/* Todo lo que se calcula a partir de las guías dadas de alta en guias/contenido/registro.js */
import { GUIAS } from '../../../guias/contenido/registro.js';
import { lang } from './i18n.js';
import { HECHAS } from './estado.js';

export { GUIAS };
export const AREAS = {
  lenguajes:{ es:'Lenguajes', en:'Languages' }, datos:{ es:'Datos', en:'Data' },
  herramientas:{ es:'Herramientas', en:'Tools' }, infra:{ es:'Infra y despliegue', en:'Infra & deploy' }
};

export const guiaPorId = id => GUIAS.find(c => c.id === id);
export const claveLeccion = (c, m, l) => `${c.id}/${m.id}-${l.id}`;
export const enlaceGuia = c => `#/g/${c.id}`;
export const enlaceLeccion = (c, m, l) => `#/g/${c.id}/${m.id}-${l.id}`;
export const publicado = c => c.estado === 'publicado';

/* todas las lecciones de la guía en orden, con su módulo */
export function lecciones(c){
  const out = [];
  c.modulos.forEach((m, mi) => m.lecciones.forEach((l, li) => out.push({ c, m, l, mi, li, clave:claveLeccion(c, m, l) })));
  return out;
}
export function estadisticas(c){
  const todas = lecciones(c), hechas = todas.filter(x => HECHAS.has(x.clave)).length;
  return { modulos:c.modulos.length, lecciones:todas.length, minutos:todas.reduce((s, x) => s + (x.l.minutos || 0), 0), hechas, pct:todas.length ? Math.round(hechas / todas.length * 100) : 0 };
}
export function estadisticasModulo(c, m){
  const total = m.lecciones.length, hechas = m.lecciones.filter(l => HECHAS.has(claveLeccion(c, m, l))).length;
  return { hechas, total, pct:total ? Math.round(hechas / total * 100) : 0 };
}
/* la primera lección sin completar (o la primera de la guía) */
export const siguiente = c => lecciones(c).find(x => !HECHAS.has(x.clave)) || lecciones(c)[0];
export function vecinos(c, clave){ const t = lecciones(c), i = t.findIndex(x => x.clave === clave); return { anterior:t[i - 1], siguiente:t[i + 1] }; }
/* 'hecha' · 'lista' (publicada) · 'borrador' (aún sin escribir) · 'pronto' (guía en preparación) */
export function estadoLeccion(c, x){
  if(HECHAS.has(x.clave)) return 'hecha';
  if(!publicado(c)) return 'pronto';
  return x.l.publicada ? 'lista' : 'borrador';
}

/* Carga el fichero de la lección: guias/contenido/<guia>/lecciones/<m>-<l>.<idioma>.js
   Si no existe en inglés, usa el español y lo indica. */
export async function cargarLeccion(c, m, l){
  if(!l.publicada) return { estado:'borrador' };
  const base = `../../../guias/contenido/${c.id}/lecciones/${m.id}-${l.id}`;
  try{
    return { estado:'ok', contenido:(await import(`${base}.${lang}.js`)).default };
  }catch(err){
    if(lang !== 'es'){
      try{ return { estado:'ok', sinTraducir:true, contenido:(await import(`${base}.es.js`)).default }; }catch(e){ err = e; }
    }
    /* falta el fichero o tiene un error de sintaxis: el detalle sale en la consola del navegador */
    console.error(`No se pudo cargar guias/contenido/${c.id}/lecciones/${m.id}-${l.id}.es.js`, err);
    return { estado:'error', error:err };
  }
}

/* Avisos en la consola del navegador si algo del registro no cuadra (solo te ayudan mientras escribes) */
(function revisarRegistro(){
  if(!GUIAS.length) console.info('Aún no hay guías dadas de alta: copia guias/contenido/_plantilla y añádela en guias/contenido/registro.js');
  const ids = new Set();
  GUIAS.forEach(c => {
    if(!c || !c.id){ console.warn('Hay una guía sin id en guias/contenido/registro.js'); return; }
    if(ids.has(c.id)) console.warn(`Guía repetida en el registro: ${c.id}`);
    ids.add(c.id);
    if(!AREAS[c.area]) console.warn(`${c.id}: el área "${c.area}" no existe (usa ${Object.keys(AREAS).join(', ')})`);
    if(!['publicado', 'preparacion'].includes(c.estado)) console.warn(`${c.id}: estado "${c.estado}" no válido (publicado o preparacion)`);
    const mods = new Set();
    (c.modulos || []).forEach(m => {
      if(mods.has(m.id)) console.warn(`${c.id}: módulo repetido ${m.id}`);
      mods.add(m.id);
      if(/-/.test(m.id)) console.warn(`${c.id}: el id de módulo "${m.id}" no puede llevar guiones`);
      const ls = new Set();
      (m.lecciones || []).forEach(l => {
        if(ls.has(l.id)) console.warn(`${c.id}/${m.id}: lección repetida ${l.id}`);
        ls.add(l.id);
        if(/-/.test(l.id)) console.warn(`${c.id}/${m.id}: el id de lección "${l.id}" no puede llevar guiones`);
      });
    });
  });
})();
