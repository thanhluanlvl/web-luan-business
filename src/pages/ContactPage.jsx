import { Clock3, Globe, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { ADDRESS, EMAIL, FACEBOOK_URL, MAP_URL, PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import useSeoMeta from '../lib/useSeoMeta';
import PageHero from '../components/PageHero';
import './Pages.css';

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

const ContactPage = () => {
  useSeoMeta({
    title: 'Liên hệ Nguyễn Thành Luân — 296 Đặng Cương, An Dương | 0966.228.133',
    description: 'Gọi hoặc nhắn Zalo 0966.228.133, ghé 296 Đặng Cương, An Dương, Hải Phòng để sửa máy, đổ mực, in ấn, làm biển hiệu.',
    url: 'https://suamayinanduong.com/lien-he',
  });

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Luôn sẵn sàng hỗ trợ"
        title="Liên hệ với chúng tôi"
        lead="Gửi ảnh thiết bị đang lỗi, mã máy hoặc kích thước biển hiệu qua Zalo để được hướng dẫn và báo phương án nhanh."
        image="/luan_storefront.png"
        crumb="Liên hệ"
      />

      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-cards">
            <a href={PHONE_TEL} className="contact-card is-primary">
              <span className="contact-icon"><Phone size={22} /></span>
              <span><small>Gọi điện</small><b>{PHONE_DISPLAY}</b></span>
            </a>
            <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon"><MessageCircle size={22} /></span>
              <span><small>Nhắn Zalo</small><b>{PHONE_DISPLAY}</b></span>
            </a>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon"><MapPin size={22} /></span>
              <span><small>Địa chỉ</small><b>{ADDRESS}</b></span>
            </a>
            <div className="contact-card">
              <span className="contact-icon"><Clock3 size={22} /></span>
              <span>
                <small>Giờ mở cửa</small>
                <b>Khoảng 7h30 – 12h · 13h30 – 20h</b>
                <em>Chủ nhật mở từ khoảng 8h · cần gấp xin gọi trước</em>
              </span>
            </div>
            <a href={`mailto:${EMAIL}`} className="contact-card">
              <span className="contact-icon"><Mail size={22} /></span>
              <span><small>Email</small><b>{EMAIL}</b></span>
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon"><Globe size={22} /></span>
              <span><small>Facebook</small><b>In ấn An Dương</b></span>
            </a>
          </div>

          <div className="contact-map">
            <iframe
              title={`Bản đồ ${ADDRESS}`}
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary contact-map-btn">
              <Navigation size={18} /> Chỉ đường đến cửa hàng
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
