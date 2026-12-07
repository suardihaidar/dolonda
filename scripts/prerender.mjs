import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = process.cwd();
const templatePath = resolve(root, 'dist/index.html');
const serverEntry = resolve(root, 'dist-ssr/entry-server.js');

const { render, getMeta } = await import(pathToFileURL(serverEntry).href);
const template = await readFile(templatePath, 'utf8');

const BASE = 'https://dolonda.my.id';
const marker = '<div id="root"></div>';

const pages = [
  { locale: 'en', out: 'dist/index.html', url: `${BASE}/` },
  { locale: 'id', out: 'dist/id/index.html', url: `${BASE}/id/` },
];

for (const { locale, out, url } of pages) {
  if (!template.includes(marker)) {
    throw new Error(`Prerender failed: "${marker}" not found in dist/index.html`);
  }

  const html = render(locale);
  const { title, description } = getMeta(locale);

  let doc = template
    .replace('<html lang="en"', `<html lang="${locale}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/, `$1${locale === 'id' ? 'id_ID' : 'en_US'}$2`)
    .replace(marker, `<div id="root">${html}</div>`);

  const outPath = resolve(root, out);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, doc);
  console.log(`Prerendered ${locale} (${html.length} chars) -> ${out}`);
}
