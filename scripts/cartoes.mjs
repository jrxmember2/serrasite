// Cartões de compartilhamento (WhatsApp, Facebook, Instagram, LinkedIn) e ícones em PNG, a partir dos arquivos do site.
// Uso: npm run cartoes, ou npm run cartoes -- sindancora para refazer um só. Precisa do Chrome instalado; se ele
// estiver em outra pasta, informe em CHROME.
// Rode de novo quando mudar uma tela de produto, a logo ou o título de uma página.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { products } from '../src/content/products.ts';

const run = promisify(execFile);
const root = resolve(import.meta.dirname, '..');
const chrome = process.env.CHROME ?? { win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe', darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }[process.platform] ?? 'google-chrome';
const file = (path) => pathToFileURL(join(root, path)).href;
const asset = (path) => file(`public${path}`);

const room = (view, text, tone) => `<main class="sala" data-tone="${tone}" style="background-image:url(${asset(`/media/sala/${view}-1920.webp`)})"><h1>${text}</h1></main>`;
const named = (name, em, headline, picture) => `<main class="produto"><p style="font-size:${1088 / em}px">${name}</p>${picture}<h1>${headline}</h1></main>`;

const cards = {
  serratech: room('corredor', 'Software que<br>devolve tempo.', 'escuro'),
  'fabrica-de-software': room('projeto', 'Fábrica de<br>software sob medida.', 'claro'),
  ancorahub: named('ÂncoraHUB', 5.236, 'Condomínios, assinatura, dados jurídicos e marca.', `<img class="marca" src="${asset('/brand/ancorahub.png')}">`),
};
for (const id of ['sindancora', 'ancorasign', 'myprocess', 'ancoradv']) {
  const { name, widthEm, headline, image, crop } = products[id];
  cards[id] = named(name, widthEm, headline, `<img class="tela" src="${asset(image)}" style="object-position:${crop ?? 'left'} top">`);
}

const page = (body) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Franklin; src: url(${file('src/fonts/libre-franklin.woff2')}); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #fff; font: 600 36px/1.12 Franklin; letter-spacing: -0.02em; color: #0e2a57; }
header { height: 92px; padding: 23px 56px; }
header img { display: block; height: 46px; }
main { position: relative; height: 538px; overflow: hidden; }
.sala { background-size: cover; background-position: center; }
.sala::before { content: ''; position: absolute; inset: 0; }
.sala[data-tone='escuro']::before { background: linear-gradient(transparent 40%, rgb(6 19 41 / 0.75)); }
.sala[data-tone='claro']::before { background: linear-gradient(rgb(243 246 248 / 0.1) 20%, rgb(243 246 248 / 0.94) 78%); }
.sala h1 { position: absolute; left: 52px; bottom: 44px; font: 600 112px/0.98 Franklin; letter-spacing: -0.04em; }
.sala[data-tone='escuro'] h1 { color: #fff; }
.sala[data-tone='claro'] h1 { font-size: 100px; }
.produto { background: linear-gradient(#647ea4, #7890b3 34%, #a9bbd2 54%, #dfe7ee 76%, #eef3f7); }
.produto p { margin: 38px 0 0 54px; line-height: 1; letter-spacing: -0.045em; color: #fff; white-space: nowrap; }
.produto h1 { position: absolute; left: 56px; bottom: 48px; width: 380px; font: inherit; text-wrap: balance; }
.tela { position: absolute; left: 480px; top: 236px; width: 664px; height: 415px; object-fit: cover; border-radius: 10px; box-shadow: 0 24px 60px rgb(6 19 41 / 0.28); }
.marca { position: absolute; right: 90px; top: 164px; height: 362px; }
</style><header><img src="${asset('/brand/serratech.svg')}"></header>${body}`;

const work = await mkdtemp(join(tmpdir(), 'cartoes-'));
const out = join(root, 'public/media/share');
await mkdir(out, { recursive: true });
async function make([name, body]) {
  const html = join(work, `${name}.html`);
  const shot = join(work, `${name}.png`);
  await writeFile(html, page(body));
  await run(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=3000', `--user-data-dir=${join(work, `perfil-${name}`)}`, `--screenshot=${shot}`, pathToFileURL(html).href]);
  // O WhatsApp ignora imagem pesada. Em JPEG, cada cartão fica bem abaixo de 300 KB.
  const { size } = await sharp(shot).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(join(out, `${name}.jpg`));
  console.log(`${name}.jpg  ${Math.round(size / 1024)} KB`);
}
const only = process.argv.slice(2);
const queue = Object.entries(cards).filter(([name]) => !only.length || only.includes(name));
while (queue.length) await Promise.all(queue.splice(0, 2).map(make));

// Ícones: o Google pede múltiplos de 48 px, o iPhone usa 180 px e a instalação no Android usa 192 e 512 px.
const icon = (size) => sharp(join(root, 'public/favicon.svg'), { density: 300 }).resize(size, size).flatten({ background: '#ffffff' }).png({ compressionLevel: 9 }).toBuffer();
for (const [name, size] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) await writeFile(join(root, `public/${name}.png`), await icon(size));
const small = await icon(48);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); // tipo: ícone
header.writeUInt16LE(1, 4); // uma imagem
header.writeUInt8(48, 6);
header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(small.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(join(root, 'public/favicon.ico'), Buffer.concat([header, small]));
await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
