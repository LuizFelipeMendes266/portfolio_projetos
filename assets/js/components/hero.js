/** Hero: nome, cargo, frase de impacto, CTAs, links e visual de rede neural. */
import { profile } from '../data/profile.js';
import { esc, tx } from '../core/dom.js';
import { ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { resumeLink } from './resume.js';

export function renderHero() {
  const r = resumeLink();
  const stats = profile.highlights.map((h) => `
    <li><span class="stat-value">${esc(h.value)}</span><span class="stat-label">${tx(h.label)}</span></li>`).join('');
  return `
  <canvas class="hero-canvas" aria-hidden="true"></canvas>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="hero-status reveal"><span class="pulse" aria-hidden="true"></span><span class="sr-only">${esc(ui('currently'))}: </span>${tx(profile.status)}</p>
      <h1 class="hero-title reveal">
        <span class="hero-name">${esc(profile.name)}</span>
        <span class="hero-role">${esc(profile.role)}</span>
      </h1>
      <p class="hero-headline reveal">${tx(profile.headline)}</p>
      <p class="hero-intro reveal">${tx(profile.intro)}</p>
      <div class="hero-cta reveal">
        <a class="btn btn-primary" href="#projects">${esc(ui('exploreProjects'))}${icon('arrowRight', { size: 18 })}</a>
        <a class="btn btn-ghost" href="${esc(r.href)}" ${r.attrs}>${icon(r.icon, { size: 18 })}${esc(r.label)}</a>
      </div>
      <ul class="hero-social reveal" aria-label="Social">
        <li><a href="${esc(profile.links.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github')}<span>GitHub</span></a></li>
        <li><a href="${esc(profile.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}<span>LinkedIn</span></a></li>
        <li><a href="mailto:${esc(profile.links.email)}" aria-label="E-mail">${icon('mail')}<span>E-mail</span></a></li>
      </ul>
    </div>
    <ul class="hero-stats reveal">${stats}</ul>
  </div>
  <a class="scroll-cue" href="#about" aria-label="${esc(ui('exploreProjects'))}"><span></span></a>`;
}
