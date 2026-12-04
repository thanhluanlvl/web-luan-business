import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Megaphone, Menu, Phone, Wrench, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from '../lib/contact';
import { SERVICE_GROUPS } from '../data/serviceGroups';
import './Navbar.css';

// Đường dẫn thuộc mục "Dịch vụ" — để tô sáng mục khi đang ở trang con.
const SERVICE_PATHS = ['/dich-vu', ...SERVICE_GROUPS.map((g) => g.to)];
const isDesktop = () => window.matchMedia('(min-width: 981px)').matches;

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 8);
  const subRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open && !subOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') { setOpen(false); setSubOpen(false); }
    };
    const onDown = (event) => {
      if (isDesktop() && subRef.current && !subRef.current.contains(event.target)) setSubOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open, subOpen]);

  const close = () => { setOpen(false); setSubOpen(false); };

  // Trang chủ có ảnh lớn ngay dưới thanh menu, nên menu nằm đè lên ảnh khi chưa cuộn.
  const isHome = location.pathname === '/';
  const overlay = isHome && !scrolled;
  const inServices = SERVICE_PATHS.includes(location.pathname);

  const className = [
    'site-header',
    isHome ? 'is-home' : '',
    overlay ? 'is-overlay' : '',
    scrolled ? 'is-scrolled' : '',
    open ? 'is-open' : '',
  ].filter(Boolean).join(' ');

  return (
    <header className={className}>
      <nav className="container nav-bar" aria-label="Điều hướng chính">
        <Link to="/" className="nav-brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            <Wrench size={20} strokeWidth={2.4} />
            <span className="brand-mark-badge"><Megaphone size={11} strokeWidth={2.6} /></span>
          </span>
          <span className="brand-text">
            <strong>Nguyễn Thành Luân</strong>
            <small>Công nghệ &amp; Quảng cáo</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="nav-menu" id="site-menu">
          <ul className="nav-links">
            <li><NavLink to="/" end onClick={close}>Trang chủ</NavLink></li>
            <li
              className={`nav-has-sub${subOpen ? ' is-sub-open' : ''}`}
              ref={subRef}
              onMouseEnter={() => isDesktop() && setSubOpen(true)}
              onMouseLeave={() => isDesktop() && setSubOpen(false)}
            >
              <button
                type="button"
                className={`nav-sub-toggle${inServices ? ' active' : ''}`}
                aria-expanded={subOpen}
                aria-controls="nav-sub-services"
                onClick={() => {
                  // Máy tính: rê chuột đã mở bảng, bấm thì vào trang Dịch vụ. Điện thoại: bấm để mở/đóng.
                  if (isDesktop()) { close(); navigate('/dich-vu'); } else setSubOpen((v) => !v);
                }}
              >
                Dịch vụ <ChevronDown size={16} className="nav-sub-caret" />
              </button>
              <div className="nav-sub" id="nav-sub-services">
                <ul>
                  {SERVICE_GROUPS.map((g) => (
                    <li key={g.to}>
                      <NavLink to={g.to} onClick={close} className="nav-sub-item">
                        <img src={g.image} alt="" loading="lazy" />
                        <span><b>{g.label}</b><small>{g.note}</small></span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <Link to="/dich-vu" className="nav-sub-all" onClick={close}>Xem tất cả dịch vụ →</Link>
              </div>
            </li>
            <li><NavLink to="/kien-thuc" onClick={close}>Kiến thức</NavLink></li>
            <li><NavLink to="/download" onClick={close}>Download</NavLink></li>
            <li><NavLink to="/pdf-tools" onClick={close}>Công cụ PDF</NavLink></li>
            <li><NavLink to="/tai-tai-lieu" onClick={close}>Công cụ tải</NavLink></li>
            <li><NavLink to="/lien-he" onClick={close}>Liên hệ</NavLink></li>
          </ul>
          <div className="nav-actions">
            <Link to="/admin" className="nav-admin" onClick={close}>Quản lý</Link>
            <a href={PHONE_TEL} className="btn-primary nav-call"><Phone size={18} /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
