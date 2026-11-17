import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageHero.css';

/* Đầu trang con: dải nền tối có ảnh mờ, đường dẫn "Trang chủ › …", tiêu đề lớn. */
const PageHero = ({ eyebrow, title, lead, image, crumb, children }) => (
  <section className="page-hero">
    {image && <img className="page-hero-bg" src={image} alt="" aria-hidden="true" />}
    <div className="container page-hero-inner">
      <nav className="page-hero-crumb" aria-label="Đường dẫn">
        <Link to="/">Trang chủ</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">{crumb || title}</span>
      </nav>
      {eyebrow && <p className="page-hero-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {lead && <p className="page-hero-lead">{lead}</p>}
      {children && <div className="page-hero-extra">{children}</div>}
    </div>
  </section>
);

export default PageHero;
