/* Línea de tiempo de 2023 a hoy (banda oscura bajo la portada). */
function certWhen(c){
  const m = (c.date.es || '').match(/([a-záéíóú]+)\.?\s+(\d{4})/i);
  return m ? (+m[2] + ((MONTHS[m[1].toLowerCase()] || 0) + .5) / 12) : null;
}
function renderChart(){
  const now = new Date();
  const nowX = now.getFullYear() + (now.getMonth() + now.getDate() / 31) / 12;
  const start = 2023, end = nowX + .14;
  const pos = x => ((x - start) / (end - start) * 100);
  const pct = x => pos(x).toFixed(2) + '%';
  const years = []; for(let y = start; y <= now.getFullYear(); y++) years.push(y);
  const job = TIMELINE[0];
  const company = (L(job.subtitle) || '').split(' · ')[0];
  const pin = (x, level, label, sub, attr) => {
    const flip = pos(x) > 72 ? ' pin-flip' : '';
    return `<button type="button" class="pin${flip}" ${attr} style="left:${pct(x)};top:${10 + level * 40}px"><span class="pin-dot" aria-hidden="true"></span><span class="pin-txt"><span class="pin-name">${label}</span><span class="pin-sub">${sub}</span></span></button>`;
  };
  const projPins = PROJECTS.map((p, i) => pin(+p.year + .5, i, p.name, L(p.status), `data-proj-id="${p.id}"`)).join('');
  const certs = CERTS.map((c, i) => ({ i, x:certWhen(c) })).filter(o => o.x).sort((a, b) => a.x - b.x);
  let lastX = -9, level = 0;
  const certPins = certs.map(o => {
    level = (o.x - lastX < .55) ? (level + 1) % 2 : 0; lastX = o.x;
    return pin(o.x, level, CERT_SHORT[o.i] || L(CERTS[o.i].title), L(CERTS[o.i].date), `data-cert-id="${o.i}"`);
  }).join('');
  document.getElementById('chart').innerHTML = `
    <div class="ch-grid">${years.map(y => `<span class="ch-line" style="left:${pct(y)}"></span>`).join('')}<span class="ch-line ch-line-now" style="left:${pct(nowX)}"></span></div>
    <div class="ch-lab ch-r1"></div>
    <div class="ch-track ch-axis ch-r1">${years.map(y => `<span class="ch-year" style="left:${pct(y)}">${y}</span>`).join('')}<span class="ch-year ch-now" style="left:${pct(nowX)}">${L(TXT.now)}</span></div>
    <div class="ch-lab ch-r2">${L(TXT.job)}</div>
    <div class="ch-track ch-r2"><button type="button" class="ch-bar" data-detail-id="${job.id}" style="width:${pct(nowX)}"><span>${L(job.title)} ${L(TXT.at)} ${company}</span><span class="ch-bar-end">${L(job.period)}</span></button></div>
    <div class="ch-lab ch-r3">${L(TXT.proj)}</div>
    <div class="ch-track ch-r3">${projPins}</div>
    <div class="ch-lab ch-r4">${L(TXT.cert)}</div>
    <div class="ch-track ch-r4">${certPins}</div>`;
  const sc = document.querySelector('.chart-scroll');
  if(sc) requestAnimationFrame(() => { sc.scrollLeft = sc.scrollWidth; });
}
