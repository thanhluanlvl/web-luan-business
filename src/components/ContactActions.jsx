import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import { useGoi } from '../ngon-ngu/dung';

/* Cặp nút dùng khắp trang: gọi và nhắn Zalo. Bản tiếng Anh để Zalo là nút chính, vì qua điện thoại tiệm nói tiếng Việt. */
const ContactActions = ({ dark = false }) => {
  const { ma, chu: { chung } } = useGoi();
  const phu = dark ? 'btn-glass' : 'btn-outline';
  const goi = <a key="goi" href={PHONE_TEL} className={ma === 'en' ? phu : 'btn-primary'}><Phone size={19} aria-hidden="true" /> {chung.goi} {PHONE_DISPLAY}</a>;
  const zalo = (
    <a key="zalo" href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={ma === 'en' ? 'btn-primary' : phu}>
      <MessageCircle size={19} aria-hidden="true" /> {chung.nhanZalo}
    </a>
  );
  return <div className="actions">{ma === 'en' ? [zalo, goi] : [goi, zalo]}</div>;
};

export default ContactActions;
