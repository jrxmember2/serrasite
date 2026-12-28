// Conferência final do export estático antes de ele virar imagem.
import { access, readFile, readdir, rename, rm } from 'node:fs/promises';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

const out = resolve(import.meta.dirname, '../out');

// public/imgs guarda capturas de trabalho com telas internas; nunca pode ser publicada.
await rm(resolve(out, 'imgs'), { recursive: true, force: true });

// O Next pré-carrega cada link pedindo __next.rota.__PAGE__.txt. No Windows ele exporta o mesmo arquivo em
// subpastas (__next.rota/__PAGE__.txt), e o pedido vira 404. No Linux já sai certo e não há nada a mover.
const segments = (await readdir(out, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && relative(out, entry.parentPath).split(sep).some((part) => part.startsWith('__next.')))
  .map((entry) => join(entry.parentPath, entry.name));
const folders = new Set();
for (const file of segments) {
  let root = dirname(file);
  while (!basename(root).startsWith('__next.')) root = dirname(root);
  await rename(file, join(dirname(root), [basename(root), ...relative(root, file).split(sep)].join('.')));
  folders.add(root);
}
for (const folder of folders) await rm(folder, { recursive: true });

// As políticas ficam fora do sitemap, mas a URL delas é pública e não pode sumir.
const required = [
  '/404',
  '/legal/politica-de-privacidade',
  '/legal/politica-de-cookies',
  '/legal/rebeca-medina-advocacia/politica-de-privacidade',
];
const sitemap = await readFile(resolve(out, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);

// Cada rota precisa do HTML e do cartão que o WhatsApp, o Facebook e o LinkedIn mostram ao compartilhar.
const missing = [];
for (const path of [...listed, ...required]) {
  const html = await readFile(resolve(out, path === '/' ? 'index.html' : `${path.slice(1)}.html`), 'utf8').catch(() => missing.push(path) && '');
  const card = html.match(/property="og:image" content="([^"]+)"/);
  if (card) await access(join(out, new URL(card[1]).pathname)).catch(() => missing.push(`${path} (cartão)`));
}
if (missing.length) {
  console.error(`Faltam arquivos em out/: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`postbuild: ${listed.length} rotas no sitemap e ${required.length} fora dele, todas com HTML.`);
