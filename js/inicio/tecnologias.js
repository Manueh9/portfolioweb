/* Sección de tecnologías: iconos, filtros y ficha con dónde se usa cada una. */
/* Logos: librería Devicon (CDN). Conceptos sin logo: iconos propios genéricos. */
const GLYPH = {
  db:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/></svg>',
  tsql:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M10 12l-2 2 2 2M14 12l2 2-2 2"/></svg>',
  ef:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="15" cy="7" rx="5.5" ry="2.3"/><path d="M9.5 7v9c0 1.3 2.5 2.3 5.5 2.3s5.5-1 5.5-2.3V7"/><path d="M3 10h4M3 14h4M5.5 8l2 2-2 2"/></svg>',
  mvc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="5" rx="1.2"/><rect x="2.5" y="16" width="6" height="5" rx="1.2"/><rect x="15.5" y="16" width="6" height="5" rx="1.2"/><path d="M11 7.5l-4.5 8.5M13 7.5l4.5 8.5M8.5 18.5h7"/></svg>',
  solid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="15" width="18" height="5" rx="1.2"/><rect x="5.5" y="9.5" width="13" height="5" rx="1.2"/><rect x="8" y="4" width="8" height="5" rx="1.2"/></svg>',
  gauge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 14l4.5-5"/><circle cx="12" cy="14.5" r="1.6"/><path d="M6.5 11.5l1 .6M12 6.5v1.2M17.5 11.5l-1 .6"/></svg>',
  loop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-2-2.7-3.7-4-5.5-4a4 4 0 0 0 0 8c1.8 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.7 4 5.5 4a4 4 0 0 0 0-8c-1.8 0-3.5 1.3-5.5 4z"/><path d="M19 6.5l-1.5 1.5 1.5 1.5"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/></svg>'
};
const TECH = {
  'C#':{ i:'dv:csharp-plain', m:['C#'] },
  'JavaScript':{ i:'dv:javascript-plain', m:['JavaScript'] },
  'SQL':{ i:'g:db', m:['SQL','T-SQL','SQL Server','SQLite','MySQL','PL/SQL'] },
  'Java':{ i:'dv:java-plain', m:['Java','Spring Boot'] },
  'Python':{ i:'dv:python-plain', m:['Python'] },
  '.NET 10':{ i:'dv:dotnetcore-plain', m:['.NET 10'] },
  'ASP.NET':{ i:'dv:dot-net-plain', m:['ASP.NET'] },
  'EF Core':{ i:'g:ef', m:['EF Core','Entity Framework'] },
  'Patrón MVC':{ i:'g:mvc', m:['MVC'] },
  'SOLID':{ i:'g:solid', m:['SOLID'] },
  'SQL Server':{ i:'dv:microsoftsqlserver-plain', m:['SQL Server'] },
  'SQLite':{ i:'dv:sqlite-plain', m:['SQLite'] },
  'T-SQL':{ i:'g:tsql', m:['T-SQL'] },
  'Optimización':{ i:'g:gauge', m:['optimiz'] },
  'Docker':{ i:'dv:docker-plain', m:['Docker'] },
  'CI/CD':{ i:'g:loop', m:['CI/CD','GitHub Actions'] },
  'GitHub Actions':{ i:'dv:githubactions-plain', m:['GitHub Actions'] },
  'Azure':{ i:'dv:azure-plain', m:[] },
  'Linux':{ i:'dv:linux-plain', m:['Linux','Ubuntu','systemd'] },
  'Caddy':{ i:'g:lock', m:['Caddy'] },
  'Cloudflare':{ i:'dv:cloudflare-plain', m:['Cloudflare'] },
  'Git':{ i:'dv:git-plain', m:['Git'] }
};
function techIcon(key){
  const t = TECH[key]; if(!t) return '';
  return t.i.startsWith('dv:') ? `<i class="devicon-${t.i.slice(3)} colored" aria-hidden="true"></i>` : `<span class="glyph" aria-hidden="true">${GLYPH[t.i.slice(2)]}</span>`;
}
/* fuentes en las que buscar cada tecnología (contenido de la propia web) */
function sources(){
  const s = PROJECTS.map(p => ({ label:p.name, kind:L(TXT.kProj), attr:`data-proj-id="${p.id}"`,
    items:[...p.tags, ...p.stack.flatMap(g => g.items)], text:p.desc.es }));
  TIMELINE.forEach(e => {
    if(!e.detail) return;
    const isJob = e.id === 'tl-job';
    s.push({ label:isJob ? (L(e.subtitle) || '').split(' · ')[0] : 'DAM', kind:L(isJob ? TXT.kJob : TXT.kEdu), attr:`data-detail-id="${e.id}"`,
      items:e.detail.tech || [], text:[e.short.es, ...(e.detail.bullets || []).map(b => b.es)].join(' ') });
  });
  return s;
}
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function usesOf(key){
  const terms = (TECH[key] || {}).m || [];
  return sources().filter(src => terms.some(term => {
    if(term === term.toLowerCase()) return src.text.toLowerCase().includes(term);
    const re = new RegExp('(^|[^A-Za-z0-9#.+])' + esc(term) + '($|[^A-Za-z0-9#+])');
    return src.items.some(it => re.test(it)) || re.test(src.text);
  }));
}

let txFilter = -1, txSel = 'C#';
const ALL_TECH = () => STACK.flatMap((g, gi) => g.items.map(it => ({ key:typeof it === 'object' ? it.es : it, label:L(it), g:gi })));

function renderTxFilters(){
  const total = ALL_TECH().length;
  const btn = (gi, label, n) => `<button type="button" class="txf" data-txf="${gi}" aria-pressed="${txFilter === gi}">${label}<span>${n}</span></button>`;
  document.getElementById('tx-filters').innerHTML = btn(-1, L(TXT.all), total) + STACK.map((g, gi) => btn(gi, L(g.label), g.items.length)).join('');
}
function renderTxGrid(){
  document.getElementById('tx-grid').innerHTML = ALL_TECH().map(t => `
    <li class="tx-item g${t.g}${txFilter !== -1 && txFilter !== t.g ? ' is-out' : ''}">
      <button type="button" class="tx-tile" data-tx="${t.key}" aria-pressed="${t.key === txSel}">
        <span class="tx-ico">${techIcon(t.key)}</span><span class="tx-name">${t.label}</span>
      </button>
    </li>`).join('');
}
function renderTxPanel(key){
  const t = ALL_TECH().find(x => x.key === key); if(!t) return;
  const uses = usesOf(key);
  const sibs = ALL_TECH().filter(x => x.g === t.g && x.key !== key);
  document.getElementById('tx-panel').innerHTML = `
    <div class="txp-head g${t.g}"><span class="txp-ico">${techIcon(key)}</span><div><p class="txp-cat">${L(STACK[t.g].label)}</p><h3 class="txp-name">${t.label}</h3></div></div>
    ${uses.length ? `<p class="txp-label">${L(TXT.uses)}</p><ul class="txp-uses">${uses.map(s => `<li><button type="button" class="txp-use" ${s.attr}><span class="txp-use-name">${s.label}</span><span class="txp-use-kind">${s.kind}</span></button></li>`).join('')}</ul>` : ''}
    <div class="txp-group"><p class="txp-label">${L(TXT.group)}</p>
    <div class="txp-sibs">${sibs.map(x => `<button type="button" class="txp-sib" data-tx="${x.key}">${techIcon(x.key)}<span>${x.label}</span></button>`).join('')}</div>`;
}
function selectTx(key){
  txSel = key;
  document.querySelectorAll('.tx-tile').forEach(b => b.setAttribute('aria-pressed', b.dataset.tx === key));
  renderTxPanel(key);
}
document.addEventListener('click', e => {
  const f = e.target.closest('[data-txf]');
  if(f){
    txFilter = +f.dataset.txf;
    renderTxFilters(); renderTxGrid();
    const first = ALL_TECH().find(t => txFilter === -1 || t.g === txFilter);
    if(first && txFilter !== -1 && ALL_TECH().find(t => t.key === txSel).g !== txFilter) selectTx(first.key);
    return;
  }
  const t = e.target.closest('[data-tx]');
  if(t){ selectTx(t.dataset.tx); if(t.classList.contains('txp-sib')){ const tile = document.querySelector(`.tx-tile[data-tx="${CSS.escape(t.dataset.tx)}"]`); if(tile && tile.offsetParent) tile.focus({preventScroll:true}); } }
});
/* vista previa al pasar el ratón; al salir vuelve a la seleccionada */
const hoverable = window.matchMedia && window.matchMedia('(hover: hover)').matches;
if(hoverable){
  document.addEventListener('mouseover', e => { const t = e.target.closest('.tx-tile'); if(t) renderTxPanel(t.dataset.tx); });
  document.addEventListener('mouseout', e => { const t = e.target.closest('.tx-tile'); if(t && !t.contains(e.relatedTarget)) renderTxPanel(txSel); });
}
