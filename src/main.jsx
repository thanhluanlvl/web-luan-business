import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { NgonNgu } from './ngon-ngu/dung';
import { laTiengAnh } from './ngon-ngu/goi';

const root = document.getElementById('root');

// Trang đã kết xuất ghi sẵn thứ tiếng ở <html lang>. Chạy thử bằng vite thì nhìn địa chỉ.
const tiengAnh = document.documentElement.lang === 'en' || (import.meta.env.DEV && laTiengAnh(window.location.pathname));
const layGoi = () => (tiengAnh ? import('./ngon-ngu/en') : import('./ngon-ngu/vi'));

// Lấy gói chữ, rồi thân bài, xong mới gắn React vào, để nội dung khớp với tệp HTML đã kết xuất.
// Không lấy được (rớt mạng) thì hỏi lại một lần; vẫn không được thì thôi không gắn: bản HTML có sẵn vẫn đọc và bấm liên kết được.
const ready = layGoi()
  .catch(() => new Promise((xong) => { setTimeout(xong, 1500); }).then(layGoi))
  .then(async ({ default: goi }) => {
    const slug = goi.goc(window.location.pathname).slice(1);
    if (goi.timBai(slug)) await goi.taiBai(slug);
    return goi;
  });

// Đếm lượt bấm gọi điện, nhắn Zalo ở mọi nút để biết trang nào đưa khách tới (xem trong Google Analytics).
document.addEventListener('click', (event) => {
  const href = event.target.closest?.('a[href]')?.getAttribute('href') || '';
  const kenh = href.startsWith('tel:') ? 'goi' : href.includes('zalo.me/') ? 'zalo' : '';
  if (kenh) window.gtag?.('event', 'bam_lien_he', { kenh, trang: window.location.pathname });
});

ready.then((goi) => {
  document.documentElement.lang = goi.ma;
  const app = (
    <StrictMode>
      <NgonNgu value={goi}>
        <BrowserRouter><App /></BrowserRouter>
      </NgonNgu>
    </StrictMode>
  );
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}, () => {});
