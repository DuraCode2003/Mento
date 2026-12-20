import 'server-only';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

// Only deliberate links become links. Example URLs in referencing guides stay as plain text.
marked.use({ tokenizer: { url: () => undefined } });

const DIR = join(process.cwd(), 'src/content/articles');

function parse(file) {
  const raw = readFileSync(join(DIR, file), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} needs a front matter block`);
  const meta = Object.fromEntries(match[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
  for (const key of ['title', 'description', 'category', 'date']) if (!meta[key]) throw new Error(`${file} is missing "${key}"`);
  return { slug: file.replace(/\.md$/, ''), ...meta, body: match[2], minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / 200)) };
}

export const getArticles = () =>
  readdirSync(DIR).filter((f) => f.endsWith('.md')).map(parse).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const getArticle = (slug) => getArticles().find((a) => a.slug === slug) || null;

// Articles are written by the Mento team and live in this repository, so their HTML is trusted.
export const renderArticle = (article) => marked.parse(article.body);

export const formatDate = (iso) => new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
