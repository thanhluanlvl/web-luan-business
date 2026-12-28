/*
 * Thân bài viết nằm riêng từng tệp JSON, chỉ tải khi mở bài. Mỗi thứ tiếng có mục lục và thư mục bài riêng,
 * hai gói ở src/ngon-ngu đưa vào đây: MUC_LUC và moBai(slug), hàm trả về cách tải thân bài.
 * taiBai(slug) trả về một promise giữ sẵn kết quả, dùng với use() của React.
 */
import { dangMo } from './dangMo';

export function taoThuVien(MUC_LUC, moBai) {
  const daTai = new Map();
  const timBai = (slug) => MUC_LUC.find((bai) => bai.slug === slug);

  function taiBai(slug) {
    if (!daTai.has(slug)) {
      const mo = moBai(slug);
      // Rớt mạng một nhịp thì hỏi lại sau 1,5 giây, vẫn không được mới coi là hỏng
      const hua = mo
        ? mo().catch(() => new Promise((xong) => { setTimeout(xong, 1500); }).then(mo))
        : Promise.reject(new Error(`Không có bài ${slug}`));
      dangMo(hua);
      hua.then(
        (bai) => { hua.status = 'fulfilled'; hua.value = bai; },
        (loi) => {
          // Giữ bản hỏng một lúc để ChanLoi báo cho khách. Xóa ngay thì React cứ tải lại mãi, bấm vào bài như không ăn.
          hua.status = 'rejected';
          hua.reason = loi;
          setTimeout(() => daTai.delete(slug), 5000);
        },
      );
      daTai.set(slug, hua);
    }
    return daTai.get(slug);
  }

  /*
   * Bài cùng lĩnh vực: ưu tiên danh sách ghi trong bài, thiếu thì lấy bài đứng kế tiếp trong lĩnh vực đó,
   * hết thì vòng lại từ đầu. Nhờ vậy bài nào cũng được bài khác dẫn tới, không dồn hết vào một bài.
   */
  function baiLienQuan(bai, soBai = 4) {
    const chon = (bai.lienQuan || []).map(timBai).filter(Boolean);
    const nhom = MUC_LUC.filter((b) => b.linhVuc === bai.linhVuc);
    const cho = nhom.findIndex((b) => b.slug === bai.slug);
    const keTiep = [...nhom.slice(cho + 1), ...nhom.slice(0, Math.max(cho, 0))].filter((b) => !chon.includes(b));
    return [...chon, ...keTiep].slice(0, soBai);
  }

  return { timBai, taiBai, baiLienQuan };
}
