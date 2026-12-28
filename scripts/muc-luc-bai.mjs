/*
 * Mục lục bài viết: đọc mọi tệp src/data/bai-viet/*.json, chỉ đưa phần đầu bài (tên, mô tả, ảnh, ngày…)
 * vào gói chữ; thân bài tải riêng khi mở bài. Ba mô-đun ảo:
 *   virtual:muc-luc-bai      { MUC_LUC }     bài tiếng Việt
 *   virtual:muc-luc-bai-en   { MUC_LUC }     bài tiếng Anh, tệp ở src/data/en/bai-viet, trùng tên với bài tiếng Việt
 *   virtual:dia-chi-en       { DIA_CHI_EN }  địa chỉ tiếng Việt -> địa chỉ tiếng Anh của mọi trang có hai bản
 */
import fs from 'node:fs';
import path from 'node:path';

const THU_MUC = { vi: path.resolve('src/data/bai-viet'), en: path.resolve('src/data/en/bai-viet') };
const TRUONG = ['slug', 'linhVuc', 'category', 'title', 'excerpt', 'image', 'imageAlt', 'imagePosition', 'readingTime', 'date', 'updated', 'serviceLink'];
// Hãng, tên máy, mã lỗi có trong thân bài, để gõ "canon 2900", "6055" hay "SC542" vào ô tìm là ra bài.
const HANG = /\b(?:Canon|HP|Brother|Ricoh|Toshiba|Konica|Fuji(?:film)?|Xerox|Epson|Pantum|Sharp|LED)\b/g;
const TEN_MAY = /(?<![\w/])(?:iR(?:-ADV)? C?|DocuCentre S|Apeos |bizhub |LBP|MF|(?:DCP|HL|MFC)-[LTJ]|(?:TN|DR)-|(?:MP|IM|SP|Laser) |e-STUDIO ?|M(?!100\b)|HP )\d{2,5}[A-Za-z]{0,3}\b|\b(?:SC\d{3}|J0\d\d|B\d{4}DW?|P1102w?|[LG]3\d{3}|C[23]\d\d|\d{4}A|CCCD)\b|\b0x[0-9a-f]{8}\b/g;
// Bài cùng ngày thì xếp theo danh sách này: bài khách hay cần đứng trước. Bài mới hơn vẫn lên đầu.
const THU_TU = JSON.parse(fs.readFileSync(path.resolve('src/data/thu-tu-bai.json'), 'utf8'));
const MANG = Object.keys(THU_TU);
const hang = (bai) => {
  const i = (THU_TU[bai.linhVuc] || []).indexOf(bai.slug);
  return i < 0 ? 999 : i;
};
const ngay = (bai) => bai.updated || bai.date || '';

// Bài do công cụ đăng định kỳ viết có thể chưa ghi lĩnh vực: suy từ trang dịch vụ mà bài trỏ tới, rồi tới tên bài.
export function doanLinhVuc(bai) {
  if (bai.linhVuc) return bai.linhVuc;
  const chu = `${bai.serviceLink?.to || ''} ${bai.slug} ${bai.category || ''}`.toLowerCase();
  if (/ho-so-nang-luc|hsnl/.test(chu)) return 'ho-so-nang-luc';
  if (/tu-dong-hoa|tro-ly|tự động/.test(chu)) return 'tu-dong-hoa';
  if (/photocopy|ricoh/.test(chu)) return 'sua-photocopy';
  if (/may-in|do-muc|sua-chua|máy/.test(chu)) return 'sua-may-in';
  return 'in-bat';
}

export function docBai(ma = 'vi') {
  return fs.readdirSync(THU_MUC[ma])
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const bai = JSON.parse(fs.readFileSync(path.join(THU_MUC[ma], f), 'utf8'));
      return { ...bai, linhVuc: doanLinhVuc(bai) };
    })
    .sort((a, b) => ngay(b).localeCompare(ngay(a)) || hang(a) - hang(b) || MANG.indexOf(a.linhVuc) - MANG.indexOf(b.linhVuc) || a.slug.localeCompare(b.slug));
}

export function dauBai(bai) {
  const chu = JSON.stringify({ ...bai, nguon: undefined }); // tên hãng trong danh sách nguồn không tính
  const may = [...new Set([...(chu.match(HANG) || []), ...(chu.match(TEN_MAY) || [])])].join(' ');
  return { ...Object.fromEntries(TRUONG.filter((t) => bai[t] !== undefined).map((t) => [t, bai[t]])), ...(may && { may }) };
}

export const diaChiEn = () => ({
  ...JSON.parse(fs.readFileSync(path.resolve('src/data/en/dia-chi.json'), 'utf8')),
  ...Object.fromEntries(docBai('en').map((bai) => [`/${bai.slug}`, `/en/${bai.duongDan}`])),
});

const AO = {
  'virtual:muc-luc-bai': () => `export const MUC_LUC = ${JSON.stringify(docBai().map(dauBai))};`,
  'virtual:muc-luc-bai-en': () => `export const MUC_LUC = ${JSON.stringify(docBai('en').map(dauBai))};`,
  'virtual:dia-chi-en': () => `export const DIA_CHI_EN = ${JSON.stringify(diaChiEn())};`,
};

export default function mucLucBai() {
  return {
    name: 'muc-luc-bai',
    resolveId: (id) => (AO[id] ? `\0${id}` : undefined),
    load: (id) => (id.startsWith('\0') ? AO[id.slice(1)]?.() : undefined),
    configureServer(server) {
      server.watcher.on('all', (_, tep) => {
        if (!/\/data\/(?:en\/)?(?:bai-viet\/|dia-chi\.json)/.test(tep.replaceAll('\\', '/'))) return;
        for (const id of Object.keys(AO)) {
          const m = server.moduleGraph.getModuleById(`\0${id}`);
          if (m) server.moduleGraph.invalidateModule(m);
        }
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}
