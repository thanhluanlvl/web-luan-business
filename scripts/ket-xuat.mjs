/*
 * Sau khi vite build xong: ghi mỗi trang thành một tệp HTML có sẵn nội dung, thẻ tìm kiếm và dữ liệu
 * có cấu trúc, để Google, Zalo, Facebook đọc được ngay mà không cần chạy JavaScript.
 * Sinh luôn sitemap.xml từ danh sách trang. Trang có hai bản Việt, Anh thì khai lẫn nhau bằng hreflang.
 *
 * Dừng hẳn (báo lỗi, không đăng bản mới) khi có trang thiếu tên, thiếu mô tả, trùng tên, hoặc liên kết trỏ
 * tới trang không có.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = path.resolve(process.argv[2] || 'dist');
const SSR = path.resolve(process.argv[3] || 'dist-ssr', 'entry-server.js');
const GOC = 'https://suamayinanduong.com';
const ANH_MAC_DINH = '/anh/chia-se.jpg';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tuyetDoi = (p) => (/^https?:/.test(p) ? p : GOC + p);

const { ROUTES, render } = await import(pathToFileURL(SSR));
// Phần trình bày (chừng 9 KB sau nén) ghi thẳng vào từng trang, đỡ một lượt hỏi máy chủ trước khi chữ hiện ra
const khung = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, css) => `<style>${fs.readFileSync(path.join(DIST, css), 'utf8').trim()}</style>`);
const manifestFile = path.join(DIST, '.vite', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));

const loi = [];
const nhac = [];
if (/\((?:width|height)\s*[<>]=?/.test(khung)) loi.push('CSS còn cú pháp (width <= …), iPhone dưới iOS 16.4 không hiểu: xem build.target trong vite.config.js');

// Hai trang tải trễ có tệp trình bày riêng: khai ngay trong HTML để chữ không hiện trần trong lúc chờ
const TRANG_TRE = { '/pdf-tools': 'src/pages/PdfTools.jsx', '/tai-tai-lieu': 'src/pages/TaiTaiLieu.jsx' };
// Gói chữ của từng thứ tiếng, kèm các mảnh nó kéo theo: khai để tải cùng lúc với tệp chính, đỡ một lượt chờ
const tepGoi = (khoa, ds = new Set()) => {
  const mon = manifest[khoa];
  if (mon && !ds.has(mon.file)) { ds.add(mon.file); (mon.imports || []).forEach((k) => tepGoi(k, ds)); }
  return ds;
};
const goiChu = Object.fromEntries(['vi', 'en'].map((ma) => [ma, [...tepGoi(`src/ngon-ngu/${ma}.js`)].filter((f) => !khung.includes(f))]));
if (!goiChu.vi.length || !goiChu.en.length) loi.push('Không thấy gói chữ src/ngon-ngu/vi.js, en.js trong bản dựng');
const tenTrang = new Map();
const lienKet = new Map();

// Bốn tệp chữ của cả web, trang nào cũng dùng ngay ở phần đầu
const phong = ['yeseva-one-vietnamese-400-normal', 'yeseva-one-latin-400-normal', 'commissioner-loe-latin', 'commissioner-loe-vietnamese']
  .map((ten) => fs.readdirSync(path.join(DIST, 'assets')).find((f) => f.startsWith(ten) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

for (const trang of ROUTES) {
  const { ma = 'vi', ban } = trang;
  const { html, seo } = await render(trang);
  if (!seo?.title || !seo?.description) { loi.push(`${trang.path}: thiếu tên hoặc mô tả`); continue; }
  if (!trang.noindex) {
    if (seo.path !== trang.path) loi.push(`${trang.path}: thẻ canonical lại ghi ${seo.path}`);
    if (tenTrang.has(seo.title)) loi.push(`${trang.path}: trùng tên với ${tenTrang.get(seo.title)}`);
    tenTrang.set(seo.title, trang.path);
    if (!/<h1[\s>]/.test(html)) loi.push(`${trang.path}: thiếu h1`);
    if (seo.title.length > 61) nhac.push(`${trang.path}: tên ${seo.title.length} ký tự (nên tới 60)`);
    if (seo.description.length < 120 || seo.description.length > 165) nhac.push(`${trang.path}: mô tả ${seo.description.length} ký tự (nên 140 đến 160)`);
  }

  // React đặt các thẻ tải trước ảnh ở đầu phần thân: chuyển lên <head>
  const taiTruoc = [];
  const than = html.replace(/<link rel="preload"[^>]*>/g, (the) => { taiTruoc.push(the); return ''; });
  for (const [, dich] of than.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    if (!lienKet.has(dich)) lienKet.set(dich, trang.path);
  }

  // Mọi ảnh có chú thích trong thân trang đều vào sitemap; ảnh thu nhỏ ở bộ sưu tập thì khai ảnh lớn
  trang.images = [...(trang.images || []), ...[...than.matchAll(/<img\b[^>]*>/g)]
    .filter(([the]) => /\salt="[^"]+"/.test(the))
    .map(([the]) => the.match(/\ssrc="(\/[^"]+)\.webp"/)?.[1])
    .filter(Boolean)
    .map((ten) => `${ten.replace(/-nho$/, '')}.webp`)];

  const anh = seo.image && fs.existsSync(path.join(DIST, seo.image)) ? seo.image : ANH_MAC_DINH;
  const url = tuyetDoi(seo.path);
  const js = [...goiChu[ma], trang.article && manifest[`src/data/${ma === 'en' ? 'en/' : ''}bai-viet/${trang.article}.json`]?.file].filter(Boolean);
  const dau = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex || trang.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    // Người dùng tiếng khác (Hàn, Nhật, Trung…) thì đưa sang bản tiếng Anh
    ...(ban ? [['vi', ban.vi], ['en', ban.en], ['x-default', ban.vi]].map(([tieng, dich]) => `<link rel="alternate" hreflang="${tieng}" href="${tuyetDoi(dich)}" />`) : []),
    `<meta property="og:type" content="${seo.type}" />`,
    `<meta property="og:locale" content="${ma === 'en' ? 'en_US' : 'vi_VN'}" />`,
    ...(ban ? [`<meta property="og:locale:alternate" content="${ma === 'en' ? 'vi_VN' : 'en_US'}" />`] : []),
    '<meta property="og:site_name" content="Nguyễn Thành Luân" />',
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${esc(tuyetDoi(anh))}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(tuyetDoi(anh))}" />`,
    ...phong,
    ...taiTruoc,
    ...js.map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
  ].join('\n    ');

  const cssTre = (manifest[TRANG_TRE[trang.path]]?.css || []).map((f) => `<link rel="stylesheet" href="/${f}" />`).join('');
  const ra = khung
    .replace('<html lang="vi">', `<html lang="${ma}">`)
    .replace(/<!--dau-trang-->[\s\S]*?<!--het-dau-trang-->/, () => dau)
    .replace('</head>', () => `${cssTre}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${than}</div>`);
  if (!ra.includes(`<html lang="${ma}">`) || ra.includes('<!--dau-trang-->') || !ra.includes(than) || !ra.includes('<style>')) loi.push(`${trang.path}: không ghép được vào khung index.html`);

  const tep = trang.file || (trang.path === '/' ? 'index.html' : `${trang.path.slice(1)}.html`);
  fs.mkdirSync(path.dirname(path.join(DIST, tep)), { recursive: true });
  fs.writeFileSync(path.join(DIST, tep), ra);
}

// Liên kết trong web phải tới trang có thật
const coTrang = new Set(ROUTES.map((r) => r.path));
for (const [dich, tu] of lienKet) {
  if (!coTrang.has(dich) && !fs.existsSync(path.join(DIST, dich)) && !fs.existsSync(path.join(DIST, `${dich}.html`))) loi.push(`${tu}: liên kết hỏng tới ${dich}`);
}

const sitemap = ROUTES.filter((r) => !r.noindex).map((r) => [
  '  <url>',
  `    <loc>${GOC}${r.path}</loc>`,
  `    <lastmod>${r.lastmod}</lastmod>`,
  ...[...new Set((r.images || []).filter(Boolean))].map((a) => `    <image:image><image:loc>${esc(tuyetDoi(a))}</image:loc></image:image>`),
  '  </url>',
].join('\n')).join('\n');
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemap}\n</urlset>\n`);
fs.rmSync(path.join(DIST, '.vite'), { recursive: true, force: true });

if (nhac.length) console.warn(`\nNên xem lại ${nhac.length} chỗ:\n - ${nhac.join('\n - ')}`);
if (loi.length) {
  console.error(`\nKết xuất hỏng ${loi.length} chỗ:\n - ${loi.join('\n - ')}`);
  process.exit(1);
}
console.log(`Kết xuất ${ROUTES.length} trang (${ROUTES.filter((r) => r.ma === 'en').length} trang tiếng Anh), sitemap ${ROUTES.filter((r) => !r.noindex).length} địa chỉ.`);
