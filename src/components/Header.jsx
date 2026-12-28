import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BRAND_NAME, PHONE_DISPLAY, PHONE_TEL } from '../lib/contact';
import { useGoi } from '../ngon-ngu/dung';
import DoiTieng from './DoiTieng';
import Lien from './Lien';
import RichText from './RichText';
import './Header.css';

const Header = () => {
  const { chu, tiem, goc, DICH_VU_KHAC, MENU_CHINH } = useGoi();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);       // menu trên điện thoại
  const [moreOpen, setMoreOpen] = useState(false); // bảng "Dịch vụ"
  const moreRef = useRef(null);
  const oDichVu = ['/dich-vu', ...DICH_VU_KHAC.map((i) => i.to)].includes(goc(pathname));

  const close = () => { setOpen(false); setMoreOpen(false); };

  // Tab ra khỏi bảng thì bảng tự đóng. Chỉ trên máy tính: ở điện thoại đóng lúc này làm mục đang bấm chạy chỗ khác
  const roiBang = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && window.matchMedia('(min-width: 78.75em)').matches) setMoreOpen(false);
  };

  useEffect(() => {
    if (!open && !moreOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      const trongBang = moreRef.current?.contains(document.activeElement);
      close();
      if (trongBang) moreRef.current.querySelector('button').focus();
    };
    const onDown = (event) => {
      if (moreOpen && moreRef.current && !moreRef.current.contains(event.target)) setMoreOpen(false);
    };
    const onBack = () => close(); // bấm Quay lại trên điện thoại thì đóng menu theo
    window.addEventListener('popstate', onBack);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('popstate', onBack);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, moreOpen]);

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <nav className="container site-nav" aria-label={chu.dauTrang.menu}>
        <Lien to="/" className="brand" onClick={close} aria-label={chu.dauTrang.veTrangChu(BRAND_NAME)}>
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <span>
            <strong>{BRAND_NAME}</strong>
            <small>{tiem.tagline}</small>
          </span>
        </Lien>

        {/* Trên điện thoại nút đổi tiếng đứng cạnh nút ba gạch, trên máy tính đứng cuối thanh menu */}
        <DoiTieng className="tieng-ngoai" />
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-chinh"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          <span className="visually-hidden">{open ? chu.dauTrang.dongMenu : chu.dauTrang.moMenu}</span>
        </button>

        <div className="menu" id="menu-chinh">
          <ul className="menu-list">
            {MENU_CHINH.map((item) => (
              <li key={item.to}><Lien nav to={item.to} onClick={close}><RichText text={item.label} /></Lien></li>
            ))}
            <li className={`menu-more${moreOpen ? ' is-open' : ''}`} ref={moreRef} onBlur={roiBang}>
              <button
                type="button"
                className={oDichVu ? 'is-current' : undefined}
                aria-expanded={moreOpen}
                aria-controls="menu-khac"
                onClick={() => setMoreOpen((value) => !value)}
              >
                {chu.chung.dichVu} <ChevronDown size={17} aria-hidden="true" />
              </button>
              <div className="menu-panel" id="menu-khac">
                <ul>
                  {/* Thẻ span giữ dấu cách trước cụm chữ dính: ô flex cắt mất dấu cách ở cuối đoạn chữ trần */}
                  {DICH_VU_KHAC.map((item) => (
                    <li key={item.to}><Lien nav to={item.to} onClick={close}><span><RichText text={item.label} /></span></Lien></li>
                  ))}
                </ul>
                <Lien nav to="/dich-vu" className="menu-all" onClick={close}>{chu.dauTrang.tatCa}</Lien>
              </div>
            </li>
            <li><Lien nav to="/kien-thuc" onClick={close}>{chu.chung.baiViet}</Lien></li>
            <li><Lien nav to="/download" onClick={close}>{chu.chung.download}</Lien></li>
            <li><Lien nav to="/lien-he" onClick={close}>{chu.chung.lienHe}</Lien></li>
          </ul>
          <a href={PHONE_TEL} className="menu-call"><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
          <DoiTieng className="tieng-trong" />
        </div>
      </nav>
    </header>
  );
};

export default Header;
