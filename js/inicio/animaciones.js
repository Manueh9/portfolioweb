/* HTML de las animaciones de trycert y ServerForge CLI (sus estilos: css/inicio/animaciones.css). */
/* ---- animación del certificado trycert (HTML reutilizable) ---- */
const CERT_ANIM = `
  <div class="tc-stage">
    <div class="tc-cert">
      <div class="tc-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></div>
      <div class="tc-k">CERTIFICADO DE FINALIZACIÓN</div>
      <div class="tc-mid">
        <div class="tc-sub">Otorgado a</div>
        <div class="tc-name">María García</div>
        <div class="tc-course">Ciberseguridad · 40 h</div>
      </div>
      <div class="tc-bottom">
        <div class="tc-foot">
          <svg width="20" height="20" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect width="7" height="7" fill="#f5f1e7"/><path d="M0 0h3v3H0z" fill="#1f2420"/><rect x="1" y="1" width="1" height="1" fill="#f5f1e7"/><path d="M4 0h3v3H4z" fill="#1f2420"/><rect x="5" y="1" width="1" height="1" fill="#f5f1e7"/><path d="M0 4h3v3H0z" fill="#1f2420"/><rect x="1" y="5" width="1" height="1" fill="#f5f1e7"/><rect x="4" y="4" width="1" height="1" fill="#1f2420"/><rect x="6" y="4" width="1" height="1" fill="#1f2420"/><rect x="5" y="5" width="1" height="1" fill="#1f2420"/><rect x="4" y="6" width="1" height="1" fill="#1f2420"/><rect x="6" y="6" width="1" height="1" fill="#1f2420"/></svg>
          <span class="tc-id">TRYCERT · 7F3A9C2E</span>
        </div>
        <div class="tc-seal"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></div>
      </div>
    </div>
    <div class="tc-fill"></div>
    <div class="tc-scan"></div>
    <div class="tc-badge"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>Verificado</div>
  </div>`;

/* ---- animación de ServerForge CLI ---- */
function sforgeAnim(){ return `
<div class="sf-stage">
  <div class="sf-win">
    <div class="sf-bar">
      <span class="sf-dot" style="background:#ff5f57"></span>
      <span class="sf-dot" style="background:#febc2e"></span>
      <span class="sf-dot" style="background:#28c840"></span>
      <span class="sf-cmd">$ sforge --all</span>
    </div>
    <div class="sf-body">
      <div class="sf-row sf-r1"><span class="sf-tick"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>System update</div>
      <div class="sf-row sf-r2"><span class="sf-tick"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>SSH hardening</div>
      <div class="sf-row sf-r3"><span class="sf-tick"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>Firewall (UFW)</div>
      <div class="sf-row sf-r4"><span class="sf-tick"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>fail2ban</div>
      <div class="sf-row sf-r5"><span class="sf-tick"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>Users · Swap · Cron</div>
      <div class="sf-prog"><div class="sf-fill"></div></div>
    </div>
  </div>
  <div class="sf-badge"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6l7.5 3v6.1c0 4.5-3.1 8.6-7.5 9.7-4.4-1.1-7.5-5.2-7.5-9.7V5.6z"/><path d="M9 12l2.2 2.2L15.4 10"/></svg>${lang === 'en' ? 'Server secured' : 'Servidor asegurado'}</div>
</div>`; }
