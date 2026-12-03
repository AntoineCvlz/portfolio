// @ts-check
/**
 * Serveur local minimal pour prévisualiser le dossier site/ (aucune dépendance) :
 * « /projets » sert projets/index.html, une adresse inconnue renvoie 404.html avec le statut 404,
 * comme l'hébergement. Sert à `npm start` et aux tests. Usage : `node tests/serve.js [port]`.
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const SITE = path.join(process.cwd(), 'site');
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 3001);

/** @type {Record<string, string>} */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

/** Fichier de site/ correspondant à une URL, ou null. */
function resolve(/** @type {string} */ pathname) {
  const clean = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');
  const candidates = [clean, path.join(clean, 'index.html')];
  for (const candidate of candidates) {
    const file = path.join(SITE, candidate);
    if (file.startsWith(SITE) && fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}

http
  .createServer((request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    const file = resolve(pathname);
    const target = file ?? path.join(SITE, '404.html');
    response.writeHead(file ? 200 : 404, {
      'Content-Type': TYPES[path.extname(target)] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(target).pipe(response);
  })
  .listen(PORT, () => console.log(`Site servi sur http://localhost:${PORT}`));
