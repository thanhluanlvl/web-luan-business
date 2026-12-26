import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  MapPin,
  MessageCircle,
  Phone,
  Wrench,
} from 'lucide-react';
import { printerArticles } from '../data/printerArticles';
import { advertisingArticles } from '../data/advertisingArticles';
import { SERVICE_GROUPS, WORK_STEPS } from '../data/serviceGroups';
import PrinterArticleCard from '../components/PrinterArticleCard';
import { PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import useSeoMeta from '../lib/useSeoMeta';
import './Home.css';
import './Pages.css';

/* Link cũ dạng /#muc (đã gửi khách, in trên tờ rơi) → chuyển sang trang riêng. */
const OLD_ANCHORS = {
  '#downloads': '/download',
  '#contact': '/lien-he',
  '#services': '/dich-vu',
  '#service-paths': '/dich-vu',
  '#projects': '/dich-vu',
  '#printer-knowledge': '/kien-thuc',
  '#advertising-knowledge': '/kien-thuc',
};

const EXPLORE = [
  {
    to: '/dich-vu',
    icon: Wrench,
    title: 'Dịch vụ',
    text: 'Sửa chữa, đổ mực, thuê photocopy, in ấn quảng cáo, đồ thể thao.',
    image: '/ai_service_printer_repair.jpg',
  },
  {
    to: '/kien-thuc',
    icon: BookOpen,
    title: 'Kiến thức',
    text: 'Hướng dẫn xử lý lỗi máy in, chọn vật liệu in, làm biển hiệu.',
    image: '/article_printer_faded_streaks.png',
  },
  {
    to: '/download',
    icon: Download,
    title: 'Download',
    text: 'IT HelpDesk hỗ trợ từ xa, Ricoh Scan Setup và kho phần mềm.',
    image: '/ai_service_computer_repair.jpg',
  },
  {
    to: '/lien-he',
    icon: MapPin,
    title: 'Liên hệ',
    text: '296 Đặng Cương, An Dương. Gọi & Zalo 0966.228.133.',
    image: '/luan_storefront.png',
  },
];

const HAI_PHONG = SERVICE_GROUPS.filter((g) => ['/in-bat-hai-phong', '/thiet-ke-ho-so-nang-luc', '/tu-dong-hoa-doanh-nghiep-hai-phong'].includes(g.to));

const latestArticles = [printerArticles[0], advertisingArticles[0], printerArticles[1]].filter(Boolean);

const Home = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();

  // Vào thẳng trang con rồi bấm về trang chủ: phải trả lại thẻ của trang chủ.
  useSeoMeta({
    title: 'Cho thuê máy photocopy giá rẻ An Dương | Đổ mực tận nơi',
    description: 'Cho thuê máy photocopy, sửa máy in, đổ mực tận nơi tại An Dương; thiết kế hồ sơ năng lực và tự động hóa doanh nghiệp tại Hải Phòng. Hotline 0966 228 133.',
    url: 'https://suamayinanduong.com/',
    image: 'https://suamayinanduong.com/og.png',
  });

  useEffect(() => {
    if (OLD_ANCHORS[hash]) navigate(OLD_ANCHORS[hash], { replace: true });
  }, [hash, navigate]);

  const renderTile = (tile) => (
    <Link className="comb-tile" to={tile.to} key={tile.to}>
      <img src={tile.image} alt={tile.alt} loading="lazy" />
      <span className="comb-label">
        <b>{tile.label}</b>
        <span>{tile.cta}</span>
      </span>
    </Link>
  );

  return (
    <div className="home-wrapper">
      {/* Đầu trang: ảnh lớn, chữ căn giữa */}
      <section className="hero-e" aria-labelledby="hero-title">
        <div className="container hero-e-inner">
          <p className="hero-e-eyebrow">Sửa chữa · In ấn · Tận nơi quanh An Dương</p>
          <h1 id="hero-title" className="hero-e-title">
            Công nghệ <b>&amp; Quảng cáo</b>
          </h1>
          <p className="hero-e-sub">296 Đặng Cương · An Dương · Hải Phòng</p>
          <div className="hero-e-actions">
            <a href={PHONE_TEL} className="btn-primary btn-lg"><Phone size={20} /> Gọi {PHONE_DISPLAY}</a>
            <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="btn-glass btn-lg">
              <MessageCircle size={20} /> Nhắn Zalo
            </a>
          </div>
        </div>
        <a href="#nhom-viec" className="hero-e-chev" aria-label="Xem các nhóm dịch vụ">
          <ChevronDown size={26} />
        </a>
      </section>

      {/* Dải cam kết */}
      <section className="stat-band" aria-label="Cam kết dịch vụ">
        <div className="container stat-band-grid">
          <div><b>8</b><span>nhóm dịch vụ{" "}<br />văn phòng &amp; quảng cáo</span></div>
          <div><b>Tận nơi</b><span>quanh An Dương,{" "}<br />cơ quan, trường học</span></div>
          <div><b>Báo trước</b><span>phương án &amp; chi phí{" "}<br />rồi mới làm</span></div>
          <div><b>Hóa đơn</b><span>đủ chứng từ{" "}<br />cho đơn vị</span></div>
        </div>
      </section>

      {/* Ba dịch vụ nhận khắp Hải Phòng */}
      <section className="section" aria-labelledby="khap-hai-phong">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Nhận khách khắp Hải Phòng</span>
            <h2 id="khap-hai-phong">In bạt, thiết kế hồ sơ năng lực và tự động hóa doanh nghiệp tại Hải Phòng</h2>
          </div>
          <div className="group-grid group-grid-2">
            {HAI_PHONG.map((g) => (
              <Link to={g.to} className="group-card" key={g.to}>
                <span className="group-card-media"><img src={g.image} alt={g.alt} loading="lazy" /></span>
                <span className="group-card-body">
                  <b>{g.label} tại Hải Phòng</b>
                  <span>{g.note}</span>
                  <em>{g.cta} <ArrowRight size={16} /></em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tám nhóm việc chính */}
      <section id="nhom-viec" className="section comb-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Chọn việc bạn đang cần</span>
            <h2>Tám nhóm việc của tiệm</h2>
            <p>Bấm vào từng ô để xem cách làm, cam kết và chi phí dự kiến của nhóm việc đó.</p>
          </div>
          <div className="comb">
            <div className="comb-row">{SERVICE_GROUPS.slice(0, 2).map(renderTile)}</div>
            <div className="comb-row comb-row-2">{SERVICE_GROUPS.slice(2, 5).map(renderTile)}</div>
            <div className="comb-row comb-row-2">{SERVICE_GROUPS.slice(5).map(renderTile)}</div>
          </div>
          <div className="section-more">
            <Link to="/dich-vu" className="btn-outline">Xem tất cả dịch vụ <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Bốn bước làm việc */}
      <section className="section steps-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Cách làm việc</span>
            <h2>Rõ ràng từ lúc nhận tới lúc bàn giao</h2>
          </div>
          <ol className="steps">
            {WORK_STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lối vào các trang */}
      <section className="section explore-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Tìm nhanh</span>
            <h2>Bạn muốn xem gì?</h2>
          </div>
          <div className="explore-grid">
            {EXPLORE.map(({ to, icon: Icon, title, text, image }) => (
              <Link to={to} className="explore-card" key={to}>
                <img src={image} alt="" loading="lazy" />
                <span className="explore-body">
                  <span className="explore-icon"><Icon size={22} /></span>
                  <b>{title}</b>
                  <span>{text}</span>
                  <em>Mở trang <ArrowRight size={16} /></em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bài viết mới */}
      <section className="section knowledge-section">
        <div className="container">
          <div className="knowledge-heading">
            <div>
              <span className="eyebrow">Kiến thức hữu ích</span>
              <h2>Bài viết mới</h2>
              <p>Hướng dẫn dễ hiểu từ những việc tiệm làm hằng ngày.</p>
            </div>
            <Link className="knowledge-all-link" to="/kien-thuc">
              Xem tất cả bài viết <ArrowRight size={18} />
            </Link>
          </div>
          <div className="knowledge-grid knowledge-grid-3">
            {latestArticles.map((a) => <PrinterArticleCard article={a} key={a.slug} />)}
          </div>
        </div>
      </section>

      {/* Giới thiệu ngắn */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-rule" />
          <p className="intro-text">
            Hộ kinh doanh Nguyễn Thành Luân nhận sửa máy tính, máy in, máy photocopy, đổ mực tận nơi và
            in bạt, in decal, thi công biển hiệu quanh An Dương, Hải Phòng. Mọi việc đều được kiểm tra,
            báo phương án và chi phí trước khi làm.
          </p>
          <div className="intro-rule" />
          <ul className="home-trust-band" aria-label="Cam kết dịch vụ">
            <li><CheckCircle2 size={19} /> Địa chỉ thật: 296 Đặng Cương</li>
            <li><CheckCircle2 size={19} /> Báo phương án trước khi làm</li>
            <li><CheckCircle2 size={19} /> Hỗ trợ tận nơi quanh An Dương</li>
            <li><CheckCircle2 size={19} /> Gọi &amp; Zalo: {PHONE_DISPLAY}</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;
