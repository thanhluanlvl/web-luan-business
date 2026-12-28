import ContactActions from './ContactActions';
import RichText from './RichText';
import { ADDRESS, MAP_URL } from '../lib/contact';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './ContactBand.css';

/* Khối cuối trang: nói đúng thứ khách cần gửi để bắt đầu, kèm nút gọi và Zalo. */
const ContactBand = ({ title, text }) => {
  const { chu: { chung, bangLienHe }, tiem } = useGoi();
  return (
    <section className="contact-band on-dark" aria-label={chung.lienHe}>
      <div className="container contact-band-grid">
        <div>
          <h2><RichText text={title || bangLienHe.tieuDe} /></h2>
          <p><RichText text={text || bangLienHe.loi} /></p>
        </div>
        <div>
          <ContactActions dark />
          <p className="contact-band-where">
            {tiem.noiTiengGi && `${tiem.noiTiengGi} `}
            {bangLienHe.hoacGhe}<a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{dinhSo(ADDRESS)}</a>. {tiem.gio}.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactBand;
