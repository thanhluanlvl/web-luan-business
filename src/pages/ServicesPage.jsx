import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { services } from '../data';
import { SERVICE_GROUPS, WORK_STEPS } from '../data/serviceGroups';
import { PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import useSeoMeta from '../lib/useSeoMeta';
import PageHero from '../components/PageHero';
import './Home.css';
import './Pages.css';

const ServicesPage = () => {
  useSeoMeta({
    title: 'Dịch vụ sửa máy, in ấn An Dương, thiết kế hồ sơ năng lực tại Hải Phòng',
    description: 'Sửa máy in, máy tính, đổ mực, in bạt, biển hiệu tại An Dương; thiết kế hồ sơ năng lực và tự động hóa doanh nghiệp tại Hải Phòng. Báo phương án trước khi làm.',
    url: 'https://suamayinanduong.com/dich-vu',
  });

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Tại cửa hàng & tận nơi"
        title="Dịch vụ của chúng tôi"
        lead="Sửa chữa thiết bị văn phòng, đổ mực, cho thuê photocopy và in ấn quảng cáo cho cơ quan, cửa hàng, gia đình quanh An Dương."
        image="/ai_hero_printing.jpg"
        crumb="Dịch vụ"
      >
        <a href={PHONE_TEL} className="btn-primary"><Phone size={18} /> Gọi {PHONE_DISPLAY}</a>
        <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="btn-glass"><MessageCircle size={18} /> Nhắn Zalo</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Tám nhóm việc chính</span>
            <h2>Chọn đúng việc bạn cần</h2>
            <p>Mỗi nhóm có trang riêng ghi rõ cách làm, cam kết và chi phí dự kiến.</p>
          </div>
          <div className="group-grid">
            {SERVICE_GROUPS.map((g) => (
              <Link to={g.to} className="group-card" key={g.to}>
                <span className="group-card-media"><img src={g.image} alt={g.alt} loading="lazy" /></span>
                <span className="group-card-body">
                  <b>{g.label}</b>
                  <span>{g.note}</span>
                  <em>{g.cta} <ArrowRight size={16} /></em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section steps-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Cách làm việc</span>
            <h2>Bốn bước rõ ràng</h2>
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

      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Chi tiết từng dịch vụ</span>
            <h2>Dịch vụ nổi bật</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card">
                <Link className="service-media" to={service.href} tabIndex={-1} aria-hidden="true">
                  <img
                    className="service-img"
                    src={service.image}
                    alt={service.imageAlt || `${service.title} tại An Dương, Hải Phòng`}
                    loading="lazy"
                    style={{ objectPosition: service.imagePosition || 'center' }}
                  />
                </Link>
                <div className="service-content">
                  <h3><Link className="service-title-link" to={service.href}>{service.title}</Link></h3>
                  <p>{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((f) => <li key={f}><CheckCircle2 size={15} /> {f}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
