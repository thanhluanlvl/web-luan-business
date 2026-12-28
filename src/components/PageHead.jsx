import { ChevronRight } from 'lucide-react';
import { useGoi } from '../ngon-ngu/dung';
import ContactActions from './ContactActions';
import Lien from './Lien';
import Photo from './Photo';
import RichText from './RichText';
import './PageHead.css';

/*
 * Điện thoại chỉ đủ chỗ cho hai nấc, để ba nấc là rớt dòng: giữ Trang chủ và nấc cha gần nhất có liên kết.
 * Tên trang đang xem thì đã nằm to ngay bên dưới.
 */
const anTrenDienThoai = (crumbs, i) => crumbs.length > 1 && (crumbs[i].to ? Boolean(crumbs[i + 1]?.to) : i > 0);

/*
 * Đầu trang con: nền sơn mài, tên trang, một câu dẫn. Có ảnh thì ảnh treo trên thanh ray vàng
 * như tấm bạt (cùng kiểu với giá phướn ở trang chủ). Ảnh màn hình thì truyền imageRatio để không bị cắt chữ.
 * compact: đầu trang bài viết, thấp hơn để người đọc gặp câu trả lời sớm.
 */
const PageHead = ({ title, lead, crumbs = [], image, imageAlt = '', imagePosition, imageRatio, actions = true, compact = false, children }) => {
  const { chung, dauTrang } = useGoi().chu;
  return (
    <header className={`page-head on-dark${image ? ' has-photo' : ''}${compact ? ' is-compact' : ''}`}>
      <div className="container page-head-grid">
        <div className="page-head-copy">
          <nav className="crumbs" aria-label={dauTrang.duongDan}>
            <ol>
              <li><Lien to="/">{chung.trangChu}</Lien></li>
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className={anTrenDienThoai(crumbs, i) ? 'crumb-an' : undefined}>
                  <ChevronRight size={15} aria-hidden="true" />
                  {crumb.to ? <Lien to={crumb.to}>{crumb.label}</Lien> : <span aria-current="page">{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1><RichText text={title} /></h1>
          {lead && <p className="page-head-lead"><RichText text={lead} /></p>}
          {actions && <ContactActions dark />}
          {children}
        </div>
        {image && (
          <div className={`page-head-photo${imageRatio ? ' is-man-hinh' : ''}`}>
            <div className="hung" style={imageRatio ? { aspectRatio: imageRatio } : undefined}>
              <Photo src={image} alt={imageAlt} position={imagePosition} priority sizes="(max-width: 900px) and (min-resolution: 2.5dppx) 62vw, (max-width: 900px) 92vw, 560px" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default PageHead;
