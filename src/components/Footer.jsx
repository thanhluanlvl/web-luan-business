import {
  ADDRESS, BUSINESS_NAME, EMAIL, FACEBOOK_URL, MAP_URL, PHONE_DISPLAY, PHONE_TEL, ZALO_URL,
} from '../lib/contact';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import DoiTieng from './DoiTieng';
import Lien from './Lien';
import RichText from './RichText';
import './Footer.css';

const cotChanTrang = ({ chu: { chung, chanTrang }, DICH_VU_KHAC, LINH_VUC, MENU_CHINH }) => [
  {
    title: chung.dichVu,
    links: [
      ...MENU_CHINH.map((item) => ({ to: item.to, label: Object.values(LINH_VUC).find((f) => f.trang === item.to).tenTrang })),
      ...DICH_VU_KHAC,
    ],
  },
  {
    title: chung.baiViet,
    links: [
      { to: LINH_VUC['sua-may-in'].thuVien, label: chanTrang.baiMayIn },
      { to: LINH_VUC['sua-photocopy'].thuVien, label: chanTrang.baiPhotocopy },
      { to: LINH_VUC['in-bat'].thuVien, label: chanTrang.baiInBat },
      { to: LINH_VUC['tu-dong-hoa'].thuVien, label: chanTrang.baiTuDongHoa },
      { to: LINH_VUC['ho-so-nang-luc'].thuVien, label: chanTrang.baiHoSo },
      { to: '/kien-thuc', label: chanTrang.tatCaBai },
    ],
  },
  {
    title: chanTrang.tiem,
    links: [
      { to: '/lien-he', label: chanTrang.duongDen },
      { to: '/dich-vu', label: chanTrang.tatCaDichVu },
      { to: '/download', label: chanTrang.phanMem },
    ],
    doiTieng: true,
  },
];

const Footer = () => {
  const goi = useGoi();
  const { ma, chu, tiem } = goi;
  const goiDien = <a key="goi" href={PHONE_TEL}>{chu.chanTrang.goiNgay}</a>;
  const zalo = <a key="zalo" href={ZALO_URL} target="_blank" rel="noopener noreferrer">{chu.chung.nhanZalo}</a>;
  return (
    <>
      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <address className="footer-shop">
            <strong>{BUSINESS_NAME.replace('Nguyễn Thành Luân', 'Nguyễn\u00a0Thành\u00a0Luân')}</strong>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">{dinhSo(ADDRESS)}</a>
            <span>{chu.muc.dienThoaiZalo}: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></span>
            <span>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
            <span>Facebook: <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">{dinhSo(tiem.facebook)}</a></span>
            <span>{tiem.gio}. {tiem.chuNhat}</span>
          </address>

          {cotChanTrang(goi).map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((item) => <li key={item.to}><Lien to={item.to}><RichText text={item.label} /></Lien></li>)}
                {column.doiTieng && <li><DoiTieng dai /></li>}
              </ul>
            </nav>
          ))}
        </div>
        <p className="container footer-note">© {BUSINESS_NAME}</p>
      </footer>

      {/* Bản tiếng Anh để Zalo trước, vì qua điện thoại tiệm nói tiếng Việt */}
      <nav className="callbar" aria-label={chu.chanTrang.lienHeNhanh}>
        {ma === 'en' ? [zalo, goiDien] : [goiDien, zalo]}
      </nav>
    </>
  );
};

export default Footer;
