/*
 * Web là SPA nên mọi đường dẫn từng trả về cùng tiêu đề, mô tả và canonical của trang chủ.
 * Sau khi build, plugin này ghi <đường dẫn>/index.html riêng cho từng trang để Google, Facebook, Zalo đọc đúng thẻ.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WEB = 'https://suamayinanduong.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function dsTrang(root) {
  const nap = (f) => import(pathToFileURL(path.join(root, 'src/data', f)).href);
  const ds = [];
  const themBai = (b) => ds.push({ slug: b.slug, title: b.metaTitle, description: b.metaDescription, image: b.heroImage || b.image });

  const [doan, theThao, hoSo, tuDong, mayIn, quangCao, inBat] = await Promise.all(
    ['segmentLandings.js', 'sportsLanding.js', 'profileLanding.js', 'automationLanding.js', 'printerArticles.js', 'advertisingArticles.js', 'printingLanding.js'].map(nap),
  );
  [doan.repairLanding, doan.advertisingLanding, theThao.sportsLanding, hoSo.profileLanding, tuDong.automationLanding, inBat.printingLanding].forEach(themBai);
  mayIn.printerArticles.forEach(themBai);
  quangCao.advertisingArticles.forEach(themBai);
  const thuMuc = path.join(root, 'src/data/bai-viet');
  fs.readdirSync(thuMuc).filter((f) => f.endsWith('.json')).forEach((f) => themBai(JSON.parse(fs.readFileSync(path.join(thuMuc, f), 'utf8'))));

  // Trang viết tay: lấy chữ ngay trong tệp trang, để chỉ phải sửa một chỗ.
  const trang = path.join(root, 'src/pages');
  for (const f of fs.readdirSync(trang).filter((x) => x.endsWith('.jsx') && x !== 'Home.jsx')) {
    const s = fs.readFileSync(path.join(trang, f), 'utf8');
    const lay = (khoa, hang) => (s.match(new RegExp(`\\b${khoa}: '([^'\\n]+)'`)) || s.match(new RegExp(`const ${hang} = '([^'\\n]+)'`)) || [])[1];
    if (!/useSeoMeta\(\{|PAGE_TITLE/.test(s) || /metaTitle/.test(s)) continue;
    const o = /useSeoMeta\(\{/.test(s) ? s.slice(s.indexOf('useSeoMeta({')) : '';
    const trongKhoi = (khoa) => (o.match(new RegExp(`\\b${khoa}: '([^'\\n]+)'`)) || [])[1];
    const title = trongKhoi('title') || lay('__', 'PAGE_TITLE');
    const description = trongKhoi('description') || lay('__', 'PAGE_DESCRIPTION');
    const url = trongKhoi('url') || lay('__', 'PAGE_URL');
    if (!title || !description || !url) throw new Error(`Thẻ tìm kiếm: không đọc được ${f}`);
    ds.push({ slug: url.replace(`${WEB}/`, ''), title, description });
  }
  for (const t of ds) {
    if (!/^[a-z0-9-]+$/.test(t.slug || '') || !t.title || !t.description) throw new Error(`Thẻ tìm kiếm thiếu: ${JSON.stringify(t)}`);
  }
  return ds;
}

export function ghiThe(html, { slug, title, description, image }) {
  const url = `${WEB}/${slug}`;
  const doi = (re, moi) => {
    if (!re.test(html)) throw new Error(`Thẻ tìm kiếm: index.html thiếu ${re}`);
    html = html.replace(re, () => moi);
  };
  doi(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  doi(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  doi(/\s*<meta name="keywords"[^>]*>/, '');
  const the = { 'name="description"': description, 'property="og:title"': title, 'property="og:description"': description, 'property="og:url"': url, 'name="twitter:title"': title, 'name="twitter:description"': description };
  if (image) {
    the['property="og:image"'] = the['name="twitter:image"'] = WEB + image;
    doi(/\s*<meta property="og:image:width"[^>]*>/, '');
    doi(/\s*<meta property="og:image:height"[^>]*>/, '');
  }
  for (const [k, v] of Object.entries(the)) doi(new RegExp(`<meta ${k}[^>]*>`), `<meta ${k} content="${esc(v)}" />`);
  return html;
}

export default function theTimKiem() {
  let cfg;
  return {
    name: 'the-tim-kiem',
    apply: 'build',
    configResolved(c) { cfg = c; },
    async closeBundle() {
      const ra = path.resolve(cfg.root, cfg.build.outDir);
      const goc = path.join(ra, 'index.html');
      if (!fs.existsSync(goc)) return;
      const html = fs.readFileSync(goc, 'utf8');
      const ds = await dsTrang(cfg.root);
      for (const t of ds) {
        fs.mkdirSync(path.join(ra, t.slug), { recursive: true });
        fs.writeFileSync(path.join(ra, t.slug, 'index.html'), ghiThe(html, t));
      }
      cfg.logger.info(`the-tim-kiem: ${ds.length} trang`);
    },
  };
}
