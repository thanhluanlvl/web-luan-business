/* Bỏ dấu tiếng Việt để tìm kiếm và tạo mã mục lục. */
export const boDau = (text) => String(text || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd');

export const maMuc = (text) => boDau(text).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const ngayViet = (iso) => (iso ? iso.split('-').map(Number).reverse().join('/') : '');

const THANG = 'January February March April May June July August September October November December'.split(' ');
export const ngayAnh = (iso) => {
  if (!iso) return '';
  const [nam, thang, ngay] = iso.split('-').map(Number);
  return `${ngay} ${THANG[thang - 1]} ${nam}`;
};

/*
 * Dấu cách không ngắt: "9,5 × 1,1 m" luôn nằm trọn trên một dòng; "An Dương", "máy in", "quảng cáo"
 * không bị xẻ đôi ở cuối dòng. Thấy từ ghép nào hay gặp mà còn bị xẻ thì thêm vào TU_GHEP.
 */
const TU_GHEP = new Set(('anh chị|ẩm thực|bài hát|băng rôn|bao nhiêu|biển hiệu|cài đặt|căn cước|chi phí|chữ nổi|chuyển khoản|chợ xuân|công nợ|công ty|công việc|cơ quan|cửa hàng|'
  + 'dấu hiệu|dịch vụ|doanh nghiệp|doanh thu|dự thầu|đầu phun|đổ mực|đội xe|động hóa|đồng ý|gian hàng|giới thiệu|hồ sơ|hộ kinh|hộp mực|hội chợ|hội nghị|hội trường|hợp đồng|huy chương|in ấn|in bạt|kẹt giấy|kế toán|khách hàng|'
  + 'kinh doanh|lặp lại|lệnh in|lúc nào|màn hình|máy in|máy photo|máy photocopy|máy tính|mặt kính|mục lục|năng lực|nền móng|nhân viên|nhắc nợ|nhận việc|nội dung|ngoài trời|ở đâu|phần mềm|quảng cáo|quy định|quy trình|'
  + 'sân khấu|sổ sách|số đếm|sửa chữa|tài khoản|tải trọng|thế nào|thông báo|tiền mặt|tin nhắn|trang trí|trả lời|tự động|vận tải|văn phòng|xây dựng').split('|'));
const chuTran = (tu) => tu.toLowerCase().replace(/[^\p{L}]/gu, '');
const giuTu = (text) => text.split(' ').map((tu, i, ds) => {
  if (i === ds.length - 1) return tu;
  const dinh = /\p{L}$/u.test(tu) && TU_GHEP.has(`${chuTran(tu)} ${chuTran(ds[i + 1])}`);
  return tu + (dinh ? '\u00a0' : ' ');
}).join('');
const DON_VI = /(\d\]?) (?=(?:m²|m2|mm|cm|km|m|kg|GB|MB|TB|dpi|px|%)(?![\p{L}\p{N}]))/gu;
/* Chỉ nhìn tới chữ sau chứ không lấy, để "296 Đặng Cương" nối được cả hai chỗ. Bản tiếng Anh viết tên không dấu. */
const DIA_DANH = /(296|An|Hải|Hồng|Đặng|Hai|Hong|Dang) (?=(?:Dương|Hải|Phong|Phòng|An|Cương|Đồng|Hòa|Hưng|Đặng|Duong|Hai|Phong|Cuong|Dong|Hoa|Hung|Dang)(?![\p{L}]))/gu;
/* Tên máy đi liền số đời máy: "MP 6001", "Windows 11". */
const TEN_SO = /\b(MP|IM|SP|HP|LBP|Windows|Win|Office|Excel) (?=\d)/g;
export const dinhSo = (text) => giuTu(String(text ?? '')
  .replace(/(\d) ?× ?(?=\d)/g, '$1\u00a0×\u00a0')
  .replace(DON_VI, '$1\u00a0')
  .replace(TEN_SO, '$1\u00a0')
  .replace(DIA_DANH, '$1\u00a0'));
