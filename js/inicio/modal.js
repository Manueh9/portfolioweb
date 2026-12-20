/* Ventana modal con el detalle de proyectos, trabajos y certificaciones. */
const modal = document.getElementById('modal');
const modalCard = document.getElementById('modal-card');
let lastFocus = null;
const CLOSE_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function showModal(html){
  lastFocus = document.activeElement;
  modalCard.innerHTML = `<button type="button" class="m-close" id="m-close" aria-label="${u('close')}">${CLOSE_ICON}</button>` + html;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCard.classList.remove('m-in'); void modalCard.offsetWidth;
  if(!reduce) modalCard.classList.add('m-in');
  modal.scrollTop = 0;
  document.getElementById('m-close').focus();
}
function closeModal(){
  if(modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if(lastFocus && lastFocus.focus) lastFocus.focus();
}
const sec = t => `<h4 class="m-sec">${t}</h4>`;

function openProject(id){
  const p = PROJECTS.find(x => x.id === id);
  if(!p) return;
  const feats = `<ul class="m-list">${p.features.map(f => `<li>${L(f)}</li>`).join('')}</ul>`;
  const stack = `<dl class="m-stack">${p.stack.map(g => `<div class="m-stack-row"><dt>${L(g.label)}</dt><dd>${g.items.map(i => chip(i)).join('')}</dd></div>`).join('')}</dl>`;
  showModal(`
    ${p.art ? `<div class="m-art ${artClass(p)}">${artFor(p)}</div>` : ''}
    <div class="m-body">
      <div class="m-top">
        <h3 class="m-title" id="m-title">${p.name}</h3>
        <span class="status"><span class="status-dot" style="--dot:${p.statusColor}"></span>${L(p.status)}</span>
      </div>
      <p class="m-sub"><span>${p.year}</span> <span>${L(p.role)}</span></p>
      <p class="m-desc">${L(p.desc)}</p>
      ${sec(u('hFeatures'))}${feats}
      ${sec(u('hStack'))}${stack}
      <div class="m-links">${projectLinks(p, {detail:false})}</div>
    </div>`);
}
function openDetail(id){
  const e = TIMELINE.find(x => x.id === id);
  if(!e || !e.detail) return;
  const d = e.detail;
  let body = '';
  if(d.desc) body += `<p class="m-desc">${L(d.desc)}</p>`;
  if(d.bullets) body += sec(u('hResp')) + `<ul class="m-list">${d.bullets.map(b => `<li>${L(b)}</li>`).join('')}</ul>`;
  if(d.tech) body += sec(u('hTech')) + `<div class="chips">${d.tech.map(t => chip(t)).join('')}</div>`;
  showModal(`
    <div class="m-body">
      <p class="m-kicker">${L(e.period)}</p>
      <h3 class="m-title" id="m-title">${L(e.title)}</h3>
      ${e.subtitle ? `<p class="m-sub">${L(e.subtitle)}</p>` : ''}
      ${body}
    </div>`);
}
function openCert(i){
  const c = CERTS[i];
  if(!c) return;
  showModal(`
    <div class="m-body">
      <p class="m-kicker">${c.issuer}</p>
      <h3 class="m-title" id="m-title">${L(c.title)}</h3>
      <p class="m-sub"><span>${L(c.date)}</span>${c.meta ? ` <span>${L(c.meta)}</span>` : ''}</p>
      <p class="m-desc">${L(c.desc)}</p>
      ${sec(u('hSkills'))}<div class="chips">${c.skills.map(s => chip(L(s))).join('')}</div>
      <p class="m-id">${u('credId')}: ${c.id}</p>
      ${c.url ? `<div class="m-links"><a href="${c.url}" target="_blank" rel="noopener" class="btn btn-primary">${u('viewCourse')}</a></div>` : ''}
    </div>`);
}

document.addEventListener('click', e => {
  const t = e.target;
  if(t.closest('#m-close')){ closeModal(); return; }
  if(t === modal){ closeModal(); return; }
  if(t.closest('#modal-card')) return;
  if(t.closest('a')) return;
  const card = t.closest('[data-proj-id]');
  if(card){ openProject(card.getAttribute('data-proj-id')); return; }
  const cert = t.closest('[data-cert-id]');
  if(cert){ openCert(+cert.getAttribute('data-cert-id')); return; }
  const det = t.closest('[data-detail-id]');
  if(det){ openDetail(det.getAttribute('data-detail-id')); return; }
});
document.addEventListener('keydown', e => {
  if(modal.hidden) return;
  if(e.key === 'Escape'){ closeModal(); return; }
  if(e.key === 'Tab'){
    const f = [].slice.call(modalCard.querySelectorAll('a[href],button:not([disabled])'));
    if(!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});
