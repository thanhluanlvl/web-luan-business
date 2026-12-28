/* Gói tiếng Anh. Dữ liệu ở src/data/en, tên tệp và cấu trúc giống hệt bản tiếng Việt. */
import { MUC_LUC } from 'virtual:muc-luc-bai-en';
import { ANH_VIEC } from '../data/en/anhViec';
import { DICH_VU } from '../data/en/dichVu';
import { DICH_VU_KHAC, LINH_VUC, MENU_CHINH } from '../data/en/linhVuc';
import { PHAN_MEM, RIENG } from '../data/en/phanMem';
import { THU_VIEN } from '../data/en/thuVien';
import { GUI_GI, MANG, PHUON } from '../data/en/trangChu';
import { ngayAnh } from '../lib/text';
import chu from './chu-en';
import { taoGoi } from './goi';

const TEP = import.meta.glob('../data/en/bai-viet/*.json', { import: 'default' });

export default taoGoi({
  ma: 'en', chu, ngay: ngayAnh, MUC_LUC, moBai: (slug) => TEP[`../data/en/bai-viet/${slug}.json`],
  ANH_VIEC, DICH_VU, DICH_VU_KHAC, GUI_GI, LINH_VUC, MANG, MENU_CHINH, PHAN_MEM, PHUON, RIENG, THU_VIEN,
});
