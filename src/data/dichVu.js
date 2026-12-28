/*
 * Danh sách trang dịch vụ. Mỗi trang một tệp trong ./dich-vu, khung chung ở src/pages/ServicePage.jsx.
 * Thêm trang: viết tệp mới, thêm vào mảng dưới đây (thứ tự này cũng là thứ tự ở trang /dich-vu và sơ đồ trang).
 * Trang ghi chung: true là trang gom của cả mảng, ở /dich-vu chỉ nhắc trong lời dẫn chứ không xếp thành một dòng.
 */
import suaMayAnDuong from './dich-vu/sua-may-an-duong.js';
import suaMayIn from './dich-vu/sua-may-in.js';
import doMuc from './dich-vu/do-muc.js';
import suaPhotocopy from './dich-vu/sua-photocopy.js';
import thuePhotocopy from './dich-vu/thue-photocopy.js';
import suaMayTinh from './dich-vu/sua-may-tinh.js';
import mangCamera from './dich-vu/mang-camera.js';
import inBat from './dich-vu/in-bat.js';
import decalBienInAn from './dich-vu/decal-bien-in-an.js';
import tuDongHoa from './dich-vu/tu-dong-hoa.js';
import hoSoNangLuc from './dich-vu/ho-so-nang-luc.js';
import theThao from './dich-vu/the-thao.js';

export const DICH_VU = [
  suaMayAnDuong, suaMayIn, doMuc, suaPhotocopy, thuePhotocopy, suaMayTinh, mangCamera,
  inBat, decalBienInAn,
  tuDongHoa,
  hoSoNangLuc, theThao,
];
