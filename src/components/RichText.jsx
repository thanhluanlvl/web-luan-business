import { Fragment } from 'react';
import { PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import { dinhSo } from '../lib/text';
import Lien from './Lien';

/*
 * Chữ trong bài viết có ba ký hiệu: **đậm**, [chữ liên kết](/duong-dan hoặc https://…), `mã lệnh`.
 * Tên có gạch nối như Wi-Fi, e-STUDIO, MFC-L2701DW luôn nằm trọn trên một dòng.
 * Số của tiệm trong câu thì bấm được: câu bảo gọi (call) là gọi, câu bảo nhắn, gửi Zalo (message, send) là mở Zalo.
 * Liên kết trong bài viết địa chỉ tiếng Việt ở cả hai bản, Lien tự đổi.
 * Liên kết tới tệp trong public (đuôi .docx, .xlsx, .pdf) thì bấm là tải về.
 * Mã lệnh ngắn nằm trọn trên một dòng; mã lệnh, đường dẫn dài thì xuống dòng sau dấu \ / ; chứ không gãy giữa chữ.
 * Đừng dùng biểu thức lùi (?<=...): iPhone cũ hơn iOS 16.4 không đọc được, cả web đứng theo.
 */
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|`[^`]+`)/g;
const TEN_GACH = /\b([A-Za-z][A-Za-z0-9]{0,4}-[A-Z0-9][A-Za-z0-9]*(?:-[A-Z0-9]+)*)/g;

const maLenh = (ma, key) => {
  if (ma.length <= 24) return <code key={key} className="lenh-ngan">{ma}</code>;
  const doan = ma.match(/[^\\/;]*[\\/;]|[^\\/;]+/g) || [];
  return <code key={key} className={ma.length <= 36 && !/^[A-Z]:/.test(ma) ? 'lenh-vua' : undefined}>{doan.map((d, i) => <Fragment key={i}>{i > 0 && <wbr />}{d}</Fragment>)}</code>;
};

const giuTen = (chu) => {
  const doan = chu.split(TEN_GACH);
  return doan.length === 1 ? chu : doan.map((phan, i) => (i % 2 ? <span key={i} className="giu-lien">{phan}</span> : phan));
};

const noiSo = (chu) => chu.split(PHONE_DISPLAY).map((phan, i, ds) => {
  if (!i) return ds.length === 1 ? giuTen(phan) : <Fragment key={i}>{giuTen(phan)}</Fragment>;
  const loi = ds[i - 1].slice(-28).match(/zalo|nhắn|gửi|gọi|\b(?:call|phone|message|send|write)\b/gi)?.pop().toLowerCase(); // chữ gần số nhất cho biết nên gọi hay nhắn
  const so = !loi ? PHONE_DISPLAY : ['gọi', 'call', 'phone'].includes(loi)
    ? <a className="text-link" href={PHONE_TEL}>{PHONE_DISPLAY}</a>
    : <a className="text-link" href={ZALO_URL} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a>;
  return <Fragment key={i}>{so}{giuTen(phan)}</Fragment>;
});

const RichText = ({ text }) => dinhSo(text).split(TOKEN).map((part, index) => {
  if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={index}>{giuTen(part.slice(2, -2))}</strong>;
  if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return maLenh(part.slice(1, -1), index);
  const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
  if (!link) return part.includes(PHONE_DISPLAY) ? <Fragment key={index}>{noiSo(part)}</Fragment> : giuTen(part);
  const [, chu, href] = link;
  const label = giuTen(chu);
  if (/\.(docx|xlsx|pdf)$/.test(href)) return <a key={index} className="text-link" href={href} download>{label}</a>;
  if (href.startsWith('/')) return <Lien key={index} className="text-link" to={href}>{label}</Lien>;
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = /^https?:/.test(href);
    return <a key={index} className="text-link" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>;
  }
  return label;
});

export default RichText;
