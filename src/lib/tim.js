import { boDau } from './text.js';

/*
 * Tìm bài: mỗi chữ gõ vào so từ đầu chữ trong bài, nên gõ "giá" không ra "giấy", gõ "AI" không ra "bài".
 *   Chữ gõ có dấu thì so đúng dấu. Chữ gõ không dấu thì thử lần lượt, cách nào có bài trước thì dùng: đúng như gõ,
 *   bỏ dấu, khớp cả giữa chữ ("2900" ra bài nói tới LBP2900), bỏ đuôi tiếng Anh ("jamming" ra "jam").
 *   Không ra bài nào thì coi như gõ sai dấu, so lại bỏ dấu hết.
 * Gõ một, hai chữ thì bài phải có đủ. Gõ cả câu ("máy in canon 2900 không in được") thì lấy cả bài có quá nửa
 * số chữ, bài có một cặp chữ ("băng rôn", "công nợ") nằm trong tên. Chữ hiếm, chữ nằm trong tên bài nặng điểm hơn.
 * Tên vùng và chữ để hỏi ("bao nhiêu", "how much") bỏ ra ngoài vì không nói lên cần bài nào.
 */
const BO_QUA = new Set(['an duong', 'hai phong', 'an hai', 'an phong', 'hong an', 'bao nhieu', 'the nao', 'lam sao', 'o dau', 'la gi', 'tai sao', 'vi sao', 'how much', 'how to', 'how do', 'what is', 'near me']);

/* Chữ thường, còn dấu. "hoá" với "hóa" là một. */
const coDau = (text) => String(text || '').toLowerCase().normalize('NFD')
  .replace(/([ou])([aey])([\u0300\u0301\u0303\u0309\u0323])(?![a-z])/g, '$1$3$2').normalize('NFC');

/* Cách viết khác nhau của cùng một thứ đưa về một, rồi tách chữ bằng dấu cách. */
const tach = (text) => ` ${text
  .replace(/wi-fi/g, 'wifi')
  .replace(/\bwi fi\b/g, 'wifi')
  .replace(/\bphoto ?cop(?:y(?:ing)?|ie?|iers?)\b|\bcopiers?\b/g, 'photocopy')
  .replace(/\bprinters\b/g, 'printer')
  .replace(/\b(?:double|two)[ -]sided\b|\bduplex\b/g, 'two-sided')
  .replace(/ch[ứu]ng minh (?:th[ưu]|nh[âa]n d[âa]n)|\b(?:cmnd|cmt)\b/g, 'cccd')
  .replace(/\bsc[ -]?(\d{3})(?:-\d{0,2})?(?![\w-])/g, 'sc$1') // "SC 542", "SC542-00"
  .replace(/\b(mp|im|sp|ir|lbp)[ -](?=\d{3})/g, '$1') // "MP 2555", "mp2555"
  .replace(/["“”'’(),.:;?!/\s-]+/g, ' ')
  .trim()} `;

const boDuoi = (t) => boDau(t).replace(/^(\w{2,})([b-df-hj-np-tv-z])\2(?:ing|ed)$|^(\w{3,}?)(?:ing|ed|ies|es|s)$/, '$1$2$3'); // còn ít nhất ba chữ cái, kẻo "led" thành "l"
const CACH = [[0, ' ', coDau], [1, ' ', boDau], [1, '', boDau], [1, ' ', boDuoi]]; // [0 có dấu, 1 bỏ dấu], chữ đứng trước, cách đổi chữ gõ vào

/* Chữ của một bài: [có dấu, bỏ dấu], mỗi kiểu gồm [tên bài, phần còn lại]. Tính một lần rồi giữ. */
const kho = new WeakMap();
const chuCua = (a) => {
  if (!kho.has(a)) kho.set(a, [coDau, boDau].map((doi) => [a.title, `${a.excerpt} ${a.category} ${a.may || ''}`].map((x) => tach(doi(x)))));
  return kho.get(a);
};
const nang = (chu, t, dau) => (chu.includes(` ${t} `) ? 1 : chu.includes(dau + t) ? 0.7 : 0); // trọn chữ nặng hơn đầu chữ

const loc = (ds, query, boHetDau) => {
  const cau = tach(coDau(query)).trim().split(' ');
  const cap = cau.map((t, i) => boDau(`${t} ${cau[i + 1] || ''}`));
  const chinh = cau.filter((_, i) => !BO_QUA.has(cap[i]) && !BO_QUA.has(cap[i - 1]));
  const tu = [...new Set(chinh.length ? chinh : cau)];
  const goKhongDau = tu.length > 1 && tu.every((t) => t === boDau(t));
  const bai = ds.map((a) => ({ a, trung: 0, diem: 0, cap: false }));
  const cong = (khop) => {
    const so = khop.filter(Boolean).length;
    if (so) bai.forEach((b, i) => { if (khop[i]) { b.trung += 1; b.diem += khop[i] * Math.log(1 + ds.length / so); } });
    return so > 0;
  };
  const cach = tu.map((t) => (goKhongDau ? CACH.slice(1) : boHetDau || t === boDau(t) ? CACH : CACH.slice(0, 1)).map(([kieu, dau, doi]) => {
    const x = doi(t);
    return bai.map(({ a }) => { const [ten, than] = chuCua(a)[kieu]; return Math.max(3 * nang(ten, x, dau), nang(than, x, dau)); });
  }));
  let khop = cach.map((c) => c.find((k) => k.some(Boolean)) || c[0]);
  // Lượt vét: hai chữ mỗi chữ ra một nẻo ("light box", "zalo bot", "photocopier jammed") thì cho mỗi chữ khớp cách nào cũng được
  if (boHetDau && goKhongDau && tu.length === 2 && tu.every((t) => t.length > 2) && !bai.some((_, i) => khop.every((k) => k[i]))) {
    khop = cach.map((c) => bai.map((_, i) => Math.max(...c.map((k) => k[i]))));
  }
  khop.forEach(cong);
  for (const c of cap.slice(0, -1)) {
    const co = BO_QUA.has(c) ? [] : bai.filter(({ a }) => chuCua(a)[1][0].includes(` ${c}`));
    if (co.length * 6 <= ds.length) for (const b of co) { b.cap = true; b.diem += 3 * Math.log(1 + ds.length / co.length); } // cặp chữ hiếm mới tính
  }
  const du = bai.filter((b) => b.trung === tu.length);
  if (tu.length < 3 || du.length > 2 || boHetDau) return { du, bai: du };
  const gan = bai.filter((b) => b.trung * 2 > tu.length || b.cap);
  for (const b of gan) b.diem *= b.trung / tu.length;
  const cao = Math.max(0, ...gan.map((b) => b.diem));
  return { du, bai: gan.filter((b) => b.trung === tu.length || b.diem > 0.4 * cao).sort((x, y) => y.diem - x.diem).slice(0, 6) };
};

/*
 * Tìm trong danh sách đầu (mục đang xem) trước, không có mới sang danh sách sau; danh sách cuối là mọi bài.
 * Trả về { bai, du, noi, gan, saiDau }: du là những bài có đủ mọi chữ; noi là số thứ tự của danh sách có bài, -1 là không nơi nào có;
 * gan: chỉ có bài gần đúng; saiDau: phải bỏ dấu của chữ gõ vào mới ra.
 */
export const tim = (query, ...danhSach) => {
  if (!tach(boDau(query)).trim()) return { bai: danhSach[0], du: danhSach[0], noi: 0, gan: false, saiDau: false };
  const tatCa = danhSach[danhSach.length - 1];
  const dungDau = loc(tatCa, query, false);
  const saiDau = !dungDau.bai.length;
  const kq = saiDau ? loc(tatCa, query, true) : dungDau;
  const dich = kq.du.length ? kq.du : kq.bai.slice(0, 1);
  const noi = danhSach.findIndex((ds) => dich.some((b) => ds.includes(b.a)));
  if (noi < 0) return { bai: [], du: [], noi, gan: false, saiDau };
  const cum = tach(boDau(query)).trimEnd();
  const dau = (b) => (chuCua(b.a)[1][0].includes(cum) ? 1 : 0); // gõ sao thấy vậy trong tên bài thì lên đầu
  return { bai: kq.bai.sort((x, y) => dau(y) - dau(x) || y.diem - x.diem).map((b) => b.a).filter((a) => danhSach[noi].includes(a)), du: kq.du.map((b) => b.a), noi, gan: !kq.du.length, saiDau };
};
