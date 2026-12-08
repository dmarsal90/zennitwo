import { defaultLocale, locales } from '@/i18n/config';

/** hreflang map of one path (without its locale prefix) across every locale. */
export const languageAlternates = (path: string, base = '') => ({
  ...Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])),
  'x-default': `${base}/${defaultLocale}${path}`,
});

// shortcut: one sitemap file holds 50,000 URLs (about 8,000 products in 6 locales); split it before that.
export const sitemapEntries = (site: string, paths: string[]) =>
  paths.flatMap((path) => {
    const alternates = { languages: languageAlternates(path, site) };
    return locales.map((l) => ({ url: `${site}/${l}${path}`, alternates }));
  });

interface Entry {
  name: string;
  path: string;
  summary?: string | null;
}

/** The llms.txt format: a title, a one-line summary and lists of links, in the default locale. */
export function llmsTxt(
  site: string,
  shop: { name: string; description: string },
  sections: { title: string; entries: Entry[] }[],
) {
  const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
  const lists = sections
    .filter(({ entries }) => entries.length > 0)
    .map(({ title, entries }) => {
      const links = entries.map(({ name, path, summary }) => {
        const link = `- [${oneLine(name)}](${site}/${defaultLocale}${path})`;
        return summary ? `${link}: ${oneLine(summary)}` : link;
      });
      return `## ${title}\n\n${links.join('\n')}`;
    });
  return [`# ${shop.name}`, `> ${shop.description}`, ...lists].join('\n\n') + '\n';
}
