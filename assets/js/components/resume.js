/** Resolve o destino do botão de currículo (PDF se houver, senão LinkedIn). */
import { profile } from '../data/profile.js';
import { ui } from '../core/i18n.js';

export function resumeLink() {
  const pdf = profile.links.resume;
  if (pdf) {
    return { href: pdf, label: ui('downloadResume'), icon: 'download', attrs: 'download target="_blank" rel="noopener"' };
  }
  return { href: profile.links.linkedin, label: ui('resume'), icon: 'file', attrs: `target="_blank" rel="noopener" title="${ui('viewResume')}"` };
}
