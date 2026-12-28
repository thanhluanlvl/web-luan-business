import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Photo from './Photo';
import SIZES from '../data/anh.json';
import { useGoi } from '../ngon-ngu/dung';
import RichText from './RichText';
import './PhotoWall.css';

// iPhone dừng ở iOS 15.0 đến 15.3 chưa có hộp thoại của trình duyệt: mở, đóng như một khung thường
const moHop = (hop) => { if (hop.open) return; if (hop.showModal) hop.showModal(); else hop.setAttribute('open', ''); };
const dongHop = (hop) => { if (!hop) return; if (hop.close) hop.close(); else hop.dispatchEvent(new Event('close')); };

const namNgang = (src) => { const [rong, cao] = SIZES[src] || []; return rong > cao * 1.2; };
const dungDoc = (src) => { const [rong, cao] = SIZES[src] || []; return cao > rong * 1.2; };
const trangGiay = (src) => { const [rong, cao] = SIZES[src] || []; return Math.abs(cao / rong - Math.SQRT2) < 0.02; }; // đúng tỉ lệ giấy A4 dựng đứng

/*
 * Xem ảnh lớn: chuyển ảnh bằng nút, phím mũi tên hoặc vuốt; đóng bằng nút X, Esc, bấm ra ngoài hoặc nút Quay lại của máy.
 * phong: hình trong bài. Hình nằm ngang mà điện thoại dựng đứng thì phóng theo chiều cao, kéo ngang để đọc chữ trong hình.
 * Hình dựng đứng trên máy tính thì mở rộng vừa mắt đọc, cuộn dọc để xem hết. Trang giấy A4 trên điện thoại thì phóng gần gấp đôi, kéo để đọc.
 */
export const Lightbox = ({ photos, index, onClose, onMove, phong = false }) => {
  const { anh } = useGoi().chu;
  const boxRef = useRef(null);
  const cham = useRef(null); // chỗ ngón tay đặt xuống
  const photo = photos[index];
  const motHinh = photos.length < 2;
  const giay = phong && trangGiay(photo.src);
  const kieu = !phong ? '' : namNgang(photo.src) ? ' is-phong' : `${dungDoc(photo.src) ? ' is-doc' : ''}${giay ? ' is-giay' : ''}`;

  useEffect(() => {
    moHop(boxRef.current);
    if (motHinh) boxRef.current.focus(); // con trỏ nằm ở nút X thì phím mũi tên, Page Down không cuộn được hình dài
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehaviorX = 'none'; // vuốt ngang là đổi ảnh, đừng để trình duyệt lùi trang

    // Thêm một nấc lịch sử cho ảnh đang mở, để nút Quay lại chỉ đóng ảnh chứ không rời trang
    let conNac = false;
    const hen = setTimeout(() => { window.history.pushState({ ...window.history.state }, ''); conNac = true; }, 0);
    const quayLai = () => { conNac = false; dongHop(boxRef.current); };
    window.addEventListener('popstate', quayLai);

    return () => {
      clearTimeout(hen);
      window.removeEventListener('popstate', quayLai);
      document.documentElement.style.overflow = overflow;
      document.documentElement.style.overscrollBehaviorX = '';
      if (conNac) window.history.back();
    };
  }, [motHinh]);

  const datTay = (event) => {
    const dangPhong = window.visualViewport?.scale > 1.05; // đang chụm phóng to thì một ngón là kéo ảnh
    cham.current = photos.length > 1 && event.touches.length === 1 && !dangPhong ? [event.touches[0].clientX, event.touches[0].clientY] : null;
  };
  const nhacTay = (event) => {
    if (!cham.current) return;
    const dx = event.changedTouches[0].clientX - cham.current[0];
    const dy = event.changedTouches[0].clientY - cham.current[1];
    cham.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) onMove(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={boxRef}
      tabIndex={-1}
      className={`lightbox${kieu}`}
      aria-label={photo.caption || photo.alt}
      onClose={onClose}
      onClick={(event) => { if (!event.target.closest('img, figcaption, button')) dongHop(boxRef.current); }}
      onKeyDown={(event) => {
        if (motHinh) return;
        if (event.key === 'ArrowRight') onMove(1);
        if (event.key === 'ArrowLeft') onMove(-1);
      }}
      onTouchStart={datTay}
      onTouchEnd={nhacTay}
    >
      <figure>
        <div className="lightbox-anh"><img src={photo.src} alt={photo.alt} /></div>
        <figcaption>
          <span className="lightbox-keo">{giay ? anh.keoDoc : anh.keoNgang}</span>
          <RichText text={photo.caption || photo.alt} />
        </figcaption>
      </figure>
      <button type="button" className="lightbox-close" onClick={() => dongHop(boxRef.current)} aria-label={anh.dong}><X size={26} /></button>
      {photos.length > 1 && (
        <>
          <button type="button" className="lightbox-prev" onClick={() => onMove(-1)} aria-label={anh.truoc}><ChevronLeft size={30} /></button>
          <button type="button" className="lightbox-next" onClick={() => onMove(1)} aria-label={anh.sau}><ChevronRight size={30} /></button>
        </>
      )}
    </dialog>
  );
};

/* Tường ảnh việc đã làm. Bấm vào ảnh để xem lớn. */
const PhotoWall = ({ photos }) => {
  const { anh } = useGoi().chu;
  const [index, setIndex] = useState(null);
  const move = useCallback((delta) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => setIndex(null), []);
  const small = photos.filter((photo) => !photo.wide);
  const last = small.length % 2 === 1 ? small[small.length - 1] : null;

  return (
    <>
      <ul className="photo-wall">
        {photos.map((photo, i) => (
          <li key={photo.src} className={photo.wide ? 'is-wide' : photo === last ? 'is-last' : undefined}>
            <figure>
              <button type="button" onClick={() => setIndex(i)} aria-label={anh.xemLon(photo.caption || photo.alt)}>
                <Photo src={photo.src} alt={photo.alt} position={photo.position} sizes={photo.wide ? '(max-width: 860px) 92vw, 780px' : photo === last ? '(max-width: 860px) 92vw, 390px' : '(max-width: 860px) 46vw, 390px'} />
              </button>
              {photo.caption && <figcaption><RichText text={photo.caption} /></figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {index !== null && <Lightbox photos={photos} index={index} onClose={close} onMove={move} />}
    </>
  );
};

export default PhotoWall;
