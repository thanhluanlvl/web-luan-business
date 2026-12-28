import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/*
 * Bấm liên kết thì trang mới hiện từ đầu, bấm Quay lại thì về đúng chỗ đang đọc dở.
 * Lần mở đầu tiên và liên kết tới một mục (#...) để trình duyệt tự lo.
 */
const cho = new Map(); // vị trí đang đọc của từng lượt xem

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const kieu = useNavigationType();
  const truoc = useRef(null);
  const luot = `${key} ${pathname}`;

  useEffect(() => {
    const ghi = () => { if (window.location.pathname === pathname) cho.set(luot, window.scrollY); };
    window.addEventListener('scroll', ghi, { passive: true });
    return () => window.removeEventListener('scroll', ghi);
  }, [luot, pathname]);

  useLayoutEffect(() => {
    const doiTrang = truoc.current !== null && truoc.current !== pathname;
    const lanDau = truoc.current === null;
    truoc.current = pathname;
    if (lanDau) return;
    if (kieu === 'POP') {
      if (doiTrang && (cho.has(luot) || !hash)) window.scrollTo({ top: cho.get(luot) || 0, left: 0, behavior: 'instant' });
    } else if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, luot, kieu]);

  return null;
};

export default ScrollToTop;
