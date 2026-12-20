/* Lo que se guarda en el navegador de cada visitante: lecciones completadas y si el panel de práctica está abierto */
import { store } from './util.js';

const CLAVE_PROGRESO = 'pf-guide-progress';
export const HECHAS = (() => { try{ return new Set(JSON.parse(store.get(CLAVE_PROGRESO) || '[]')); }catch(e){ return new Set(); } })();

export function alternarHecha(clave){
  if(HECHAS.has(clave)) HECHAS.delete(clave); else HECHAS.add(clave);
  store.set(CLAVE_PROGRESO, JSON.stringify([...HECHAS]));
}

export const prefs = { panelAbierto: store.get('pf-lab-open') === '1' };
export function setPanelAbierto(v){ prefs.panelAbierto = v; store.set('pf-lab-open', v ? '1' : '0'); }
