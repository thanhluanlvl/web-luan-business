/* Xem thử bản đã dựng, địa chỉ chạy như trên Vercel: không đuôi .html, trang lạ trả 404 thật.  node scripts/xem-thu.mjs [cổng] [thư mục] */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const cong = Number(process.argv[2] || 4180);
const goc = path.resolve(process.argv[3] || 'dist');
const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
const LOAI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://may');
  let duong;
  try { duong = decodeURIComponent(pathname); } catch { res.writeHead(400); res.end('Địa chỉ sai'); return; }
  const chuyen = (vercel.redirects || []).find((r) => r.source === duong);
  if (chuyen) { res.writeHead(308, { location: chuyen.destination }); res.end(); return; }
  if (duong !== '/' && duong.endsWith('/')) { res.writeHead(308, { location: duong.slice(0, -1) }); res.end(); return; }
  const thu = duong === '/' ? ['index.html'] : [duong.slice(1), `${duong.slice(1)}.html`];
  let tep = thu.map((t) => path.join(goc, t)).find((t) => t.startsWith(goc) && fs.existsSync(t) && fs.statSync(t).isFile());
  const ma = tep ? 200 : 404;
  tep ||= path.join(goc, '404.html');
  const duoi = path.extname(tep);
  const nen = /html|js|css|svg|xml/.test(duoi) && /gzip/.test(req.headers['accept-encoding'] || '');
  const than = fs.readFileSync(tep);
  res.writeHead(ma, { 'content-type': LOAI[duoi] || 'application/octet-stream', ...(nen ? { 'content-encoding': 'gzip' } : {}), 'cache-control': duong.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' });
  res.end(nen ? zlib.gzipSync(than) : than);
}).listen(cong, '127.0.0.1', () => console.log(`http://127.0.0.1:${cong}`));
