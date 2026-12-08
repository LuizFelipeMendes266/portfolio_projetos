/** Cabeçalho fixo: logo, navegação entre seções, troca de idioma e menu mobile. */
import { site } from '../data/site.js';
import { profile } from '../data/profile.js';
import { tx, esc } from '../core/dom.js';
import { ui, getLang } from '../core/i18n.js';
import { icon } from '../core/icons.js';

export function renderHeader() {
  const links = site.nav.map((n) => `<li><a href="#${n.id}" data-nav="${n.id}">${tx(n.label)}</a></li>`).join('');
  const other = getLang() === 'pt' ? 'en' : 'pt';
  return `
  <div class="container header-inner">
    <a class="brand" href="#top" aria-label="${esc(profile.name)}">
      <span class="brand-mark" aria-hidden="true">${esc(profile.initials)}</span>
      <span class="brand-name">${esc(profile.name)}</span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Main">
      <ul class="nav-list">${links}</ul>
    </nav>
    <div class="header-actions">
      <button class="lang-toggle" type="button" data-action="lang" data-lang="${other}" aria-label="${esc(ui('switchLang'))}" title="${esc(ui('switchLang'))}">
        ${icon('globe', { size: 16 })}<span class="lang-current">${getLang().toUpperCase()}</span><span class="lang-sep">/</span><span class="lang-other">${other.toUpperCase()}</span>
      </button>
      <button class="menu-toggle" type="button" data-action="menu" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(ui('menu'))}">
        ${icon('menu')}
      </button>
    </div>
  </div>`;
}
