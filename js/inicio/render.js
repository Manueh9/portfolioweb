/* Dibuja las secciones que salen de datos.js (proyectos, trayectoria, certificaciones…). */
function renderAll(){
  renderChart();

  document.getElementById('projects').innerHTML = PROJECTS.map((p, i) => `
    <article class="slab ${i % 2 ? 'slab-pop slab-flip' : 'slab-purple'}" data-proj-id="${p.id}">
      <div class="slab-text">
        <p class="slab-k">${i === 0 ? `<span class="tag-feat">${u('featured')}</span>` : ''}<span>${p.year}</span></p>
        <h3 class="slab-name">${p.name}</h3>
        <p class="status"><span class="status-dot"></span>${L(p.status)}</p>
        <p class="slab-tag">${L(p.tagline)}</p>
        <ul class="slab-tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        <div class="slab-links">${projectLinks(p)}</div>
      </div>
      <div class="slab-art ${artClass(p)}">${artFor(p)}</div>
    </article>`).join('');

  renderTxFilters(); renderTxGrid(); renderTxPanel(txSel);

  document.getElementById('timeline').innerHTML = TIMELINE.map((e, i) => `
    <article class="htl-item${i === 0 ? ' htl-now' : ''}">
      <span class="htl-node" aria-hidden="true"></span>
      <p class="htl-period">${L(e.period)}</p>
      <h3 class="htl-title">${L(e.title)}</h3>
      ${e.subtitle ? `<p class="htl-sub">${L(e.subtitle)}</p>` : ''}
      <p class="htl-short">${L(e.short)}</p>
      ${e.detail ? `<button type="button" class="btn btn-purple btn-sm" data-detail-id="${e.id}">${u('details')}</button>` : ''}
    </article>`).join('');

  document.getElementById('certs').innerHTML = CERTS.map((c, i) => `
    <article class="crow" data-cert-id="${i}">
      <p class="crow-date"><span>${L(c.date)}</span></p>
      <div class="crow-main">
        <h4>${L(c.title)}</h4>
        <p class="crow-iss">${c.issuer}${c.meta ? ` <span class="crow-meta">${L(c.meta)}</span>` : ''}</p>
        <div class="chips">${c.skills.map(s => chip(L(s))).join('')}</div>
      </div>
      <div class="crow-side"><button type="button" class="crow-more">${u('details')}</button><span class="crow-id">${u('idLabel')} ${c.id}</span></div>
    </article>`).join('');
}
