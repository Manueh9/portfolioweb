/* Trozos de HTML reutilizables (chips, enlaces de proyecto, animación de cada proyecto). */
function chip(t, cls){ return `<span class="chip${cls ? ' ' + cls : ''}">${t}</span>`; }
function artFor(p){ return p.art === 'trycert' ? CERT_ANIM : p.art === 'sforge' ? sforgeAnim() : ''; }
function artClass(p){ return p.art === 'trycert' ? 'tc-art' : p.art === 'sforge' ? 'sf-art' : ''; }
function projectLinks(p, opts){
  opts = opts || {};
  let h = '';
  if(p.demo)   h += `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary">${u('viewProject')}</a>`;
  if(p.github && opts.code !== false) h += `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost">${u('code')}</a>`;
  if(opts.detail !== false) h += `<button type="button" class="btn btn-ghost" data-open="proj">${u('details')}</button>`;
  return h;
}
