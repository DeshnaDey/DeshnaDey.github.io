// Shared by index.html (portfolio) and edit.html (editor).
// Content lives in data.js; this file holds the behaviour both pages need.

const GH_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>`;
const LINK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
const EYE_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

// Escape plain-text fields before putting them into HTML or attributes.
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

// ---------- Local drafts ----------
// The editor keeps a draft in this browser. It only wins over the published
// data.js while it is newer, so an old draft can never hide a newer deploy.
const STORAGE_KEY = 'deshna_portfolio_v2';

function loadFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && (saved._updated || 0) > (DATA._updated || 0)) Object.assign(DATA, saved);
  } catch (e) { /* storage unavailable or corrupt: use the published data */ }
}

// ---------- Shared rendering ----------
function skillBarsHTML() {
  return `<div class="glass-card skill-group reveal" style="grid-column:1/-1;">
    <h3 class="skill-group-title">&#10022; Proficiency</h3>
    <div class="skill-bars">
      ${DATA.proficiency.map(b => `
        <div class="skill-bar-item">
          <div class="skill-bar-header"><span>${esc(b.label)}</span><span>${esc(b.value)}%</span></div>
          <div class="bar-track"><div class="bar-fill" data-width="${b.value / 100}"></div></div>
        </div>`).join('')}
    </div>
  </div>`;
}

function timelineCardHTML(e, org) {
  return `<div class="timeline-dot ${e.current ? 'active' : ''}"></div>
      <div class="glass-card timeline-card">
        <div class="timeline-date">${esc(e.date)}</div>
        <h3 class="timeline-title">${esc(e.title)}</h3>
        <div class="timeline-sub">${esc(org)}${e.sub ? ' &middot; ' + esc(e.sub) : ''}</div>
        <div class="timeline-desc">${esc(e.desc)}</div>
        ${e.badge ? `<span class="badge ${e.current ? 'present' : ''}">${e.current ? '&#9679; ' : ''}${esc(e.badge)}</span>` : ''}
      </div>`;
}

function certBodyHTML(c) {
  return `<div class="cert-icon">${esc(c.abbr)}</div>
      <div style="flex:1">
        <h3 class="cert-title">${esc(c.title)}</h3>
        <div class="cert-issuer">${esc(c.issuer)}</div>
        <div class="cert-date">${esc(c.date)}</div>
        <div class="cert-skills">${c.skills.map(s => `<span class="cert-skill">${esc(s)}</span>`).join('')}</div>
        ${c.file ? `<button type="button" class="cert-view-btn" onclick="openLightbox('${esc(c.id)}')">${EYE_ICON} View Certificate</button>` : ''}
      </div>`;
}

function projectBodyHTML(p) {
  const name = esc(p.title);
  return `<div class="project-header">
        <div class="project-sym">&#10022;</div>
        <div class="project-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener" class="icon-link" title="GitHub" aria-label="${name} on GitHub">${GH_ICON}</a>` : ''}
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener" class="icon-link" title="Live" aria-label="${name} live site">${LINK_ICON}</a>` : ''}
        </div>
      </div>
      <h3 class="project-title">${name}</h3>
      <div class="project-desc">${esc(p.desc)}</div>
      <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${esc(t)}</span>`).join('')}</div>`;
}

const MORE_PROJECTS_HTML = `<div class="glass-card project-card more-card">
    <div class="more-sym">&#8853;</div>
    <h3 class="project-title">And more...</h3>
    <div class="project-desc">More experiments and hackathon builds live on my GitHub.</div>
    <a href="https://github.com/DeshnaDey" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top:4px;">
      ${GH_ICON} View All on GitHub
    </a>
  </div>`;

function renderPhoto() {
  const img = document.getElementById('photo-img');
  const fallback = document.getElementById('photo-fallback');
  const hasPhoto = Boolean(DATA.photo);
  if (hasPhoto && img.getAttribute('src') !== DATA.photo) img.src = DATA.photo;
  img.style.display = hasPhoto ? 'block' : 'none';
  fallback.style.display = hasPhoto ? 'none' : '';
}

function renderAll() {
  renderAbout(); renderSkills(); renderExperience(); renderEducation();
  renderCertifications(); renderProjects(); renderPhoto();
}

// ---------- Certificate lightbox ----------
let lightboxOpener = null;

function openLightbox(certId) {
  const cert = DATA.certifications.find(c => c.id === certId);
  if (!cert || !cert.file) return;
  const inner = document.getElementById('lightbox-inner');
  const media = cert.fileType === 'application/pdf'
    ? `<iframe src="${esc(cert.file)}" title="${esc(cert.title)}"></iframe>`
    : `<img src="${esc(cert.file)}" alt="${esc(cert.title)} certificate" />`;
  inner.innerHTML = `<button type="button" class="lightbox-close" aria-label="Close certificate" onclick="closeLightbox()">&#10005;</button>${media}`;
  lightboxOpener = document.activeElement;
  document.getElementById('lightbox').classList.remove('hidden');
  inner.querySelector('.lightbox-close').focus();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.getElementById('lightbox-inner').innerHTML = '';
  if (lightboxOpener) { lightboxOpener.focus(); lightboxOpener = null; }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.getElementById('lightbox').classList.contains('hidden')) closeLightbox();
});

// ---------- Navigation ----------
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');

function setMenu(open) {
  navbar.classList.toggle('menu-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}
function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 30); }

navToggle.addEventListener('click', () => setMenu(!navbar.classList.contains('menu-open')));
navbar.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Animations ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const phrases = [
  'Student. Builder. Data enthusiast.',
  'B.Tech CSE · Big Data Analytics · SRM IST.',
  'Exploring AI/ML and Generative AI.',
  'Turning raw data into meaningful insight.',
  'Open to internships and collaborations.',
];
let pIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');
function type() {
  const cur = phrases[pIdx];
  if (!deleting) {
    typedEl.textContent = cur.slice(0, ++cIdx);
    if (cIdx === cur.length) { deleting = true; setTimeout(type, 2000); return; }
  } else {
    typedEl.textContent = cur.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 38 : 58);
}
if (reduceMotion) typedEl.textContent = phrases[0];
else setTimeout(type, 1400);

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });

// Only watches elements not shown yet, so calling it again never re-hides content.
function initReveal() {
  document.querySelectorAll('.reveal:not(.visible), .timeline-item:not(.visible)').forEach(el => revealObs.observe(el));
}

// Watches the track, not the bar: a bar at scaleX(0) has no area to intersect.
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const fill = e.target.firstElementChild;
    fill.style.transform = `scaleX(${parseFloat(fill.dataset.width)})`;
    barObs.unobserve(e.target);
  });
});
function initBars() {
  document.querySelectorAll('.bar-track').forEach(track => barObs.observe(track));
}
