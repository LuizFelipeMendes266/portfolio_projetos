/** Seção de contato e rodapé. */
import { profile } from '../data/profile.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { sectionHeader } from './sectionHeader.js';
import { resumeLink } from './resume.js';

export function renderContact() {
  const r = resumeLink();
  const l = profile.links;
  const handle = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  return `
  <div class="container">
    ${sectionHeader(site.sections.contact)}
    <div class="contact-panel reveal">
      <div class="contact-copy">
        <h3>${tx(profile.contact.title)}</h3>
        <p>${tx(profile.contact.text)}</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="mailto:${esc(l.email)}">${icon('mail', { size: 18 })}${esc(l.email)}</a>
          <button class="btn btn-ghost btn-icon" type="button" data-action="copy-email" data-email="${esc(l.email)}" aria-label="${esc(ui('copyEmail'))}" title="${esc(ui('copyEmail'))}">${icon('copy', { size: 18 })}</button>
        </div>
        <p class="copy-feedback" role="status" aria-live="polite"></p>
      </div>
      <ul class="contact-links">
        <li><a href="${esc(l.linkedin)}" target="_blank" rel="noopener">${icon('linkedin')}<span><strong>LinkedIn</strong><small>${esc(handle(l.linkedin))}</small></span>${icon('arrowUpRight', { size: 16 })}</a></li>
        <li><a href="${esc(l.github)}" target="_blank" rel="noopener">${icon('github')}<span><strong>GitHub</strong><small>${esc(handle(l.github))}</small></span>${icon('arrowUpRight', { size: 16 })}</a></li>
        <li><a href="mailto:${esc(l.email)}">${icon('mail')}<span><strong>E-mail</strong><small>${esc(l.email)}</small></span>${icon('arrowUpRight', { size: 16 })}</a></li>
        <li><a href="${esc(r.href)}" ${r.attrs}>${icon(r.icon)}<span><strong>${esc(r.label)}</strong><small>${esc(profile.links.resume ? 'PDF' : ui('viewResume'))}</small></span>${icon('arrowUpRight', { size: 16 })}</a></li>
      </ul>
    </div>
  </div>`;
}

export function renderFooter() {
  return `
  <div class="container footer-inner">
    <p>© ${new Date().getFullYear()} ${esc(profile.name)}. ${esc(ui('footer'))}</p>
    <a class="text-link" href="#top">${esc(ui('backToTop'))}${icon('arrowUp', { size: 14 })}</a>
  </div>`;
}
