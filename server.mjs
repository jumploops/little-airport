import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
const files = { '/': 'index.html', '/index.html': 'index.html', '/src/app.js': 'src/app.js', '/src/missions.js': 'src/missions.js', '/src/progress.js': 'src/progress.js', '/src/art.js': 'src/art.js', '/src/session.js': 'src/session.js', '/src/style.css': 'src/style.css' };
for (const filename of readdirSync(new URL('./public/audio/', import.meta.url))) {
  if (/^[a-z-]+\.(mp3|wav)$/.test(filename)) files[`/audio/${filename}`] = `public/audio/${filename}`;
}
files['/fonts/Andika-Regular.ttf']='public/fonts/Andika-Regular.ttf';
files['/src/completion.js']='src/completion.js';
files['/src/audio.js']='src/audio.js';
files['/src/phonics.js']='src/phonics.js';
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', wav:'audio/wav', mp3:'audio/mpeg', ttf:'font/ttf' };
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (!files[path] || !['GET','HEAD'].includes(req.method)) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const body = await readFile(fileURLToPath(new URL(files[path], import.meta.url)));
    res.writeHead(200, {'Content-Type': types[files[path].split('.').pop()] + '; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch { res.writeHead(500); res.end('Could not load the app'); }
}).listen(port, '0.0.0.0', () => console.log(`Little Airfield: http://localhost:${port}`));
