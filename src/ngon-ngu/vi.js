/* Gói tiếng Việt. */
import { MUC_LUC } from 'virtual:muc-luc-bai';
import { ANH_VIEC } from '../data/anhViec';
import { DICH_VU } from '../data/dichVu';
import { DICH_VU_KHAC, LINH_VUC, MENU_CHINH } from '../data/linhVuc';
import { PHAN_MEM, RIENG } from '../data/phanMem';
import { THU_VIEN } from '../data/thuVien';
import { GUI_GI, MANG, PHUON } from '../data/trangChu';
import { ngayViet } from '../lib/text';
import chu from './chu-vi';
import { taoGoi } from './goi';

const TEP = import.meta.glob('../data/bai-viet/*.json', { import: 'default' });

export default taoGoi({
  ma: 'vi', chu, ngay: ngayViet, MUC_LUC, moBai: (slug) => TEP[`../data/bai-viet/${slug}.json`],
  ANH_VIEC, DICH_VU, DICH_VU_KHAC, GUI_GI, LINH_VUC, MANG, MENU_CHINH, PHAN_MEM, PHUON, RIENG, THU_VIEN,
});
