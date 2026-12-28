import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { dauBai, diaChiEn, docBai } from '../scripts/muc-luc-bai.mjs';
import { ANH_VIEC as anhVi } from '../src/data/anhViec.js';
import { DICH_VU as dichVuVi } from '../src/data/dichVu.js';
import { ANH_VIEC as anhEn } from '../src/data/en/anhViec.js';
import { DICH_VU as dichVuEn } from '../src/data/en/dichVu.js';
import * as linhVucEn from '../src/data/en/linhVuc.js';
import * as phanMemEn from '../src/data/en/phanMem.js';
import * as thuVienEn from '../src/data/en/thuVien.js';
import * as trangChuEn from '../src/data/en/trangChu.js';
import * as linhVucVi from '../src/data/linhVuc.js';
import * as phanMemVi from '../src/data/phanMem.js';
import * as thuVienVi from '../src/data/thuVien.js';
import * as trangChuVi from '../src/data/trangChu.js';
import { tim } from '../src/lib/tim.js';
import chuEn from '../src/ngon-ngu/chu-en.js';
import chuVi from '../src/ngon-ngu/chu-vi.js';

const baiVi = docBai('vi');
const baiEn = docBai('en');
const boDuoi = (url) => url.replace(/-en\.webp$/, '.webp');

/* Khung của một mẩu dữ liệu: tên khóa, độ dài mảng, địa chỉ, ảnh; bỏ chữ. Hai bản phải cùng khung. */
const GIU = new Set(['to', 'trang', 'thuVien', 'src', 'image', 'imagePhone', 'url', 'slug', 'linhVuc', 'vung', 'position', 'imagePosition', 'kind', 'id']);
const khung = (x, khoa, giu = GIU) => {
  if (Array.isArray(x)) return x.map((y) => khung(y, khoa, giu));
  if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort().filter((k) => k !== 'nghia').map((k) => [k, khung(x[k], k, giu)]));
  if (typeof x === 'string') return giu.has(khoa) ? boDuoi(x) : 'chữ';
  return typeof x === 'function' ? 'hàm' : x;
};

test('chữ giao diện của hai bản cùng một bộ khóa', () => {
  assert.deepEqual(khung(chuEn, '', new Set()), khung(chuVi, '', new Set()));
});

test('menu, trang chủ, thư viện, trang tải của hai bản cùng địa chỉ, cùng ảnh', () => {
  for (const [vi, en] of [[linhVucVi, linhVucEn], [trangChuVi, trangChuEn], [thuVienVi, thuVienEn], [phanMemVi, phanMemEn]]) {
    assert.deepEqual(khung({ ...en }), khung({ ...vi }));
  }
  assert.deepEqual(khung(anhEn), khung(anhVi));
});

test('trang dịch vụ: bản tiếng Anh cùng số khối, cùng dòng, cùng địa chỉ', () => {
  assert.deepEqual(dichVuEn.map((p) => p.slug), dichVuVi.map((p) => p.slug));
  dichVuVi.forEach((vi, i) => {
    // Bản tiếng Anh không cần ghi ngày sửa
    const bo = (trang) => khung({ ...trang, updated: undefined });
    assert.deepEqual(bo(dichVuEn[i]), bo(vi), vi.slug);
  });
});

test('địa chỉ tiếng Anh: đúng dạng, không trùng nhau', () => {
  const bang = diaChiEn();
  const ds = Object.values(bang);
  assert.equal(new Set(ds).size, ds.length);
  for (const [vi, en] of Object.entries(bang)) {
    assert.match(vi, /^\/[a-z0-9-]*$/);
    assert.match(en, /^\/en(\/[a-z0-9-]+)?$/);
  }
  for (const p of dichVuVi) assert.ok(bang[`/${p.slug}`], `thiếu địa chỉ tiếng Anh: ${p.slug}`);
});

test('bài tiếng Anh ứng với một bài tiếng Việt, cùng mảng, cùng ảnh, cùng số mục', () => {
  const viet = new Map(baiVi.map((b) => [b.slug, b]));
  for (const en of baiEn) {
    const vi = viet.get(en.slug);
    assert.ok(vi, `không có bài tiếng Việt: ${en.slug}`);
    assert.equal(en.linhVuc, vi.linhVuc, en.slug);
    assert.equal(boDuoi(en.image), vi.image, en.slug);
    assert.equal(en.sections.length, vi.sections.length, en.slug);
    assert.deepEqual(en.lienQuan, vi.lienQuan, en.slug);
    for (const muc of en.sections) if (muc.mauNghia) assert.equal(muc.mauNghia.length, muc.mau.length, `${en.slug}: ${muc.heading}`);
    // Liên kết trong bài viết bằng địa chỉ tiếng Việt, trang tự đổi
    assert.doesNotMatch(JSON.stringify(en), /"\/en\/|\]\(\/en\//, en.slug);
  }
});

test('mọi ảnh bản tiếng Anh dùng đều có tệp', () => {
  const chu = JSON.stringify([baiEn, dichVuEn, anhEn, trangChuEn.PHUON]);
  for (const url of new Set(chu.match(/\/anh\/[\w/-]+\.webp/g))) assert.ok(fs.existsSync(`public${url}`), url);
});

test('ô tìm tiếng Anh: từ gợi ý nào cũng ra bài', () => {
  const ds = baiEn.map(dauBai);
  for (const [muc, tu] of Object.entries(chuEn.thuVien.goiY)) for (const t of [tu].flat()) assert.ok(tim(t, ds).bai.length, `${muc}: ${t}`);
  assert.match(tim('paper jam', ds).bai[0].title.toLowerCase(), /jam/);
  assert.match(tim('sc542', ds).bai[0].title.toLowerCase(), /sc error code/);
  assert.match(tim('company profile', ds).bai[0].title.toLowerCase(), /company profile/);
});
