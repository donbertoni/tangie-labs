import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ttf': 'font/ttf' };
const server = createServer(async (req, res) => {
  // Form submissions are intentionally NOT accepted locally. Netlify owns real capture.
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end('Envio disponível apenas na versão publicada no Netlify.'); return; }
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, `.${path}`);
    if (file !== root && !file.startsWith(root + sep)) throw new Error('Invalid path');
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404); res.end('Página não encontrada.'); }
});
server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log(`Tangie Hospitality em http://0.0.0.0:${process.env.PORT || 3000}`));
