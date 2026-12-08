/**
 * Ponto de entrada do site.
 * Renderiza cada componente no seu contêiner, liga os eventos e cuida
 * do roteamento por hash (#/projeto/<slug>) e da troca de idioma.
 */
import { site } from './data/site.js';
import { profile } from './data/profile.js';
import { t, getLang, setLang, ui } from './core/i18n.js';
import { $, $$ } from './core/dom.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderProjects, applyFilter } from './components/projects.js';
import { initModal, openCase, closeCase, refreshCase } from './components/projectModal.js';
import { renderSkills } from './components/skills.js';
import { renderExperience } from './components/experience.js';
import { renderEducation } from './components/education.js';
import { renderContact, renderFooter } from './components/contact.js';
import { initNeuralCanvas } from './components/neuralCanvas.js';
import { initReveal } from './components/reveal.js';

let activeFilter = 'all';
let disposeCanvas = () => {};

// id do contêiner no index.html -> função que gera o HTML
const VIEWS = {
  'site-header': renderHeader,
  hero: renderHero,
  about: renderAbout,
  projects: () => renderProjects(activeFilter),
  skills: renderSkills,
  experience: renderExperience,
  education: renderEducation,
  contact: renderContact,
  'site-footer': renderFooter,
};

function updateMeta() {
  const lang = getLang();
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = t(site.meta.title);
  $('meta[name="description"]')?.setAttribute('content', t(site.meta.description));
  $('meta[property="og:locale"]')?.setAttribute('content', lang === 'pt' ? 'pt_BR' : 'en_US');
  $('.skip-link').textContent = ui('skipToContent');
}

function render() {
  updateMeta();
  for (const [id, view] of Object.entries(VIEWS)) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = view();
  }
  applyFilter($('#projects'), activeFilter);
  disposeCanvas();
  disposeCanvas = initNeuralCanvas($('.hero-canvas'));
  initReveal();
  observeSections();
  refreshCase();
}

/* ------------------------------------------------------------- navegação */
let sectionObserver;
function observeSections() {
  sectionObserver?.disconnect();
  const links = new Map($$('[data-nav]').map((a) => [a.dataset.nav, a]));
  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  site.nav.forEach((n) => { const s = document.getElementById(n.id); if (s) sectionObserver.observe(s); });
}

function toggleMenu(force) {
  const btn = $('.menu-toggle');
  if (!btn) return;
  const open = force ?? btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', open ? ui('closeMenu') : ui('menu'));
  document.body.classList.toggle('menu-open', open);
}

/* ---------------------------------------------------------------- rotas */
function route() {
  const m = location.hash.match(/^#\/projeto\/([\w-]+)/);
  if (m) {
    if (!openCase(m[1])) history.replaceState('', '', '#projects');
  } else {
    closeCase();
  }
}

/* ---------------------------------------------------------------- eventos */
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action], [data-filter], a[href^="#"]');
  if (!el) return;

  if (el.dataset.filter) {
    activeFilter = el.dataset.filter;
    applyFilter($('#projects'), activeFilter);
    return;
  }

  switch (el.dataset.action) {
    case 'lang':
      setLang(el.dataset.lang);
      render();
      $('.lang-toggle')?.focus();
      return;
    case 'menu':
      toggleMenu();
      return;
    case 'copy-email':
      try {
        await navigator.clipboard.writeText(el.dataset.email);
        const fb = $('.copy-feedback');
        fb.textContent = ui('emailCopied');
        setTimeout(() => { fb.textContent = ''; }, 2500);
      } catch { location.href = `mailto:${el.dataset.email}`; }
      return;
    default:
  }

  // Links internos para seções: fecha o menu mobile
  if (el.matches('a[href^="#"]') && !el.getAttribute('href').startsWith('#/')) toggleMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggleMenu(false);
});

// Estilo do cabeçalho ao rolar
const onScroll = () => document.body.classList.toggle('is-scrolled', window.scrollY > 12);
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('hashchange', route);

/* ------------------------------------------------------------------ init */
initModal();
render();
onScroll();
route();
document.documentElement.classList.add('js-ready');

// Dados estruturados (SEO): Person
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Data Scientist',
  url: site.url,
  image: new URL(profile.photo, site.url).href,
  sameAs: [profile.links.github, profile.links.linkedin],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade de São Paulo' },
  knowsAbout: ['Data Science', 'Machine Learning', 'Anomaly Detection', 'Forecasting', 'MLOps', 'Generative AI', 'LLM', 'RAG'],
});
document.head.appendChild(ld);
