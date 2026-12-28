/* Bản chạy lúc dựng web: trả về HTML đầy đủ của từng trang (xem scripts/ket-xuat.mjs). */
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { getSeo, resetSeo } from './lib/seo';
import { NgonNgu } from './ngon-ngu/dung';
import en from './ngon-ngu/en';
import vi from './ngon-ngu/vi';

/* Ngày sửa của /dich-vu, /lien-he, /download. Trang dịch vụ có `updated` riêng trong tệp của nó. */
const NGAY_WEB = '2026-12-27';
const moiNhat = (ds) => ds.map((a) => a.updated || a.date).sort().at(-1) || NGAY_WEB;

/* Mọi trang của một thứ tiếng. noindex: có trang nhưng không đưa vào sitemap. ban: địa chỉ của trang ở hai bản. */
const trangCua = (goi) => [
  { path: '/', lastmod: moiNhat(goi.MUC_LUC) },
  { path: '/dich-vu', lastmod: NGAY_WEB },
  ...goi.DICH_VU.map((page) => ({
    path: `/${page.slug}`,
    lastmod: page.updated || NGAY_WEB,
    images: [page.image, ...page.blocks.flatMap((b) => [...(b.photos || []).map((p) => p.src), b.image?.src])],
  })),
  ...Object.entries(goi.THU_VIEN).map(([id, page]) => ({
    path: page.to,
    lastmod: moiNhat(id === 'tat-ca' ? goi.MUC_LUC : goi.MUC_LUC.filter((a) => a.linhVuc === id)),
  })),
  ...goi.MUC_LUC.map((bai) => ({ path: `/${bai.slug}`, lastmod: bai.updated || bai.date, article: bai.slug, images: [bai.image] })),
  { path: '/lien-he', lastmod: NGAY_WEB },
  { path: '/download', lastmod: NGAY_WEB },
].map((trang) => ({ ...trang, ma: goi.ma, path: goi.duong(trang.path), ban: goi.haiBan(trang.path) }));

export const ROUTES = [
  ...trangCua(vi),
  ...trangCua(en),
  { path: '/pdf-tools', noindex: true },
  { path: '/tai-tai-lieu', noindex: true },
  { path: '/admin', noindex: true },
  { path: '/404', noindex: true, file: '404.html' },
];

export async function render({ path, ma, article }) {
  // Trang quản lý đọc phiên đăng nhập trong trình duyệt nên để trống phần thân
  if (path === '/admin') return { html: '', seo: { title: 'Quản lý nội dung | Nguyễn Thành Luân', description: 'Trang quản lý dành cho tiệm.', path, type: 'website', noindex: true } };
  const goi = ma === 'en' ? en : vi;
  if (article) await goi.taiBai(article);
  resetSeo();
  const errors = [];
  const { prelude } = await prerender(
    <StrictMode><NgonNgu value={goi}><StaticRouter location={path}><App /></StaticRouter></NgonNgu></StrictMode>,
    { progressiveChunkSize: 1e9, onError: (error) => { errors.push(error); } },
  );
  const html = await new Response(prelude).text();
  if (errors.length) throw errors[0];
  return { html, seo: getSeo() };
}
