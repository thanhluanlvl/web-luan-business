/*
 * Mỗi thứ tiếng là một gói: chữ giao diện, dữ liệu trang, bài viết. Trình duyệt chỉ tải gói của trang đang mở.
 *
 * Trang nào cũng được gọi bằng ĐỊA CHỈ TIẾNG VIỆT của nó, ở cả hai bản: liên kết trong bài, `to`, `lienQuan`, `baiViet`.
 * duong() đổi địa chỉ đó sang địa chỉ thật của bản đang xem, trang chưa có bản tiếng Anh thì giữ địa chỉ tiếng Việt.
 * Bảng địa chỉ: src/data/en/dia-chi.json (trang) và `duongDan` trong từng bài ở src/data/en/bai-viet (bài).
 */
import { DIA_CHI_EN } from 'virtual:dia-chi-en';
import { taoThuVien } from '../lib/bai';
import { TIEM } from '../lib/contact';
import { taoSchema } from '../lib/seo';

const VE_VIET = Object.fromEntries(Object.entries(DIA_CHI_EN).map(([vi, en]) => [en, vi]));
const CHI_TIENG_VIET = ['/pdf-tools', '/tai-tai-lieu'];

export const laTiengAnh = (duong) => duong === '/en' || duong.startsWith('/en/');
const boGach = (duong) => duong.replace(/(.)\/+$/, '$1');
const tach = (to) => { const i = to.search(/[#?]/); return i < 0 ? [to, ''] : [to.slice(0, i), to.slice(i)]; };

export function taoGoi({ ma, chu, MUC_LUC, moBai, ...duLieu }) {
  const anh = ma === 'en';
  const duong = (to) => {
    const [trang, duoi] = tach(to);
    return ((anh && DIA_CHI_EN[trang]) || trang) + duoi;
  };
  /* Từ địa chỉ trên trình duyệt về địa chỉ tiếng Việt của trang. */
  const goc = (duongTrang) => { const d = boGach(duongTrang); return (anh && VE_VIET[d]) || d; };

  const goi = {
    ma, chu, tiem: TIEM[ma], duong, goc, MUC_LUC, ...duLieu, ...taoThuVien(MUC_LUC, moBai),
    /* Hai địa chỉ của cùng một trang; null khi trang chỉ có một bản. */
    haiBan: (viPath) => (DIA_CHI_EN[viPath] ? { vi: viPath, en: DIA_CHI_EN[viPath] } : null),
    /* Nút đổi tiếng: sang đúng trang đang xem; trang chưa có bản kia thì về chỗ gần nhất. */
    sangTiengKia: (duongTrang) => {
      if (anh) return VE_VIET[boGach(duongTrang)] || '/';
      const vi = boGach(duongTrang);
      return DIA_CHI_EN[vi] || DIA_CHI_EN[goi.timBai(vi.slice(1)) ? '/kien-thuc' : CHI_TIENG_VIET.includes(vi) ? '/download' : '/'];
    },
  };
  goi.schema = taoSchema(goi);
  return goi;
}
