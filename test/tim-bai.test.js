import assert from 'node:assert/strict';
import test from 'node:test';
import { dauBai, docBai } from '../scripts/muc-luc-bai.mjs';
import { tim } from '../src/lib/tim.js';

const bai = docBai().map(dauBai);
const ten = (query, ...ds) => tim(query, ...(ds.length ? ds : [bai])).bai.map((a) => a.title.toLowerCase());

test('gõ từ hay hỏi thì bài đứng đầu đúng việc', () => {
  assert.match(ten('đổ mực')[0], /đổ mực/);
  assert.match(ten('kẹt giấy')[0], /kẹt giấy/);
  assert.match(ten('ket giay')[0], /kẹt giấy/);
  assert.match(ten('băng rôn')[0], /băng rôn/);
  assert.match(ten('hồ sơ năng lực')[0], /hồ sơ năng lực/);
});

test('chữ gần giống nhau không lẫn vào nhau', () => {
  const coChu = (query, mau) => tim(query, bai).bai.every((a) => mau.test(`${a.title} ${a.excerpt} ${a.category}`));
  assert.ok(coChu('giá', /(^|[\s“"(])giá/i));
  assert.ok(coChu('AI', /(^|[\s“"(])AI/i));
});

test('Wi-Fi viết kiểu nào cũng ra, số đời máy gõ thiếu chữ vẫn ra', () => {
  assert.deepEqual(ten('wifi'), ten('Wi-Fi'));
  assert.ok(ten('wifi').length > 0);
  assert.ok(ten('2900').length > 0);
  assert.deepEqual(ten('lbp2900'), ten('2900'));
  assert.match(ten('cccd')[0], /căn cước/);
  for (const ma of ['sc542', 'SC 542', 'SC542-00', '542']) assert.match(ten(ma)[0], /lỗi sc/);
});

test('gõ hãng kèm số máy, gõ mỗi kiểu một khác vẫn ra', () => {
  assert.ok(ten('canon 2900').length > 1);
  assert.ok(ten('canon 2900').every((a) => ten('2900').includes(a)));
  assert.ok(ten('mp2555').length > 0);
  assert.deepEqual(ten('mp2555'), ten('MP 2555'));
  assert.match(ten('chứng minh thư')[0], /căn cước/);
  assert.deepEqual(ten('tự động hoá'), ten('tự động hóa'));
  assert.match(ten('két giấy')[0], /kẹt giấy/);
});

// Mẫu chỉ nói việc, không nói tên bài: sau này thêm bài mới cùng việc thì bài kiểm vẫn đúng.
test('gõ cả câu thì bài đúng việc đứng đầu', () => {
  const dau = (cau, mau, bang = bai) => assert.match(tim(cau, bang).bai[0]?.title || '', mau, cau);
  dau('máy in bị kẹt giấy liên tục', /kẹt giấy/i);
  dau('in bạt giá bao nhiêu', /giá/i);
  dau('máy in in ra tờ trắng', /trắng/i);
  dau('xin phép treo băng rôn', /băng rôn/i);
  dau('phần mềm quản lý công nợ', /công nợ/i);
  dau('thuê máy photocopy giá rẻ', /thuê máy photocopy/i);
  const en = docBai('en').map(dauBai);
  dau('how do i clear a paper jam', /jam/i, en);
  dau('printer keeps jamming', /jam/i, en);
  const ganDung = tim('máy in bị kẹt giấy zzzz', bai);
  assert.equal(ganDung.gan, true);
  assert.ok(ganDung.bai.length <= 6);
});

test('chữ ngắn không lôi ra bài lạc đề, chữ viết rời viết liền là một', () => {
  assert.ok(ten('led').length > 0 && ten('led').length < bai.length / 6);
  assert.deepEqual(ten('gas'), []);
  assert.deepEqual(ten('wi fi'), ten('wifi'));
  assert.match(ten('chat bot')[0], /chatbot/);
  const en = docBai('en').map(dauBai);
  assert.deepEqual(ten('yes', en), []);
  assert.match(ten('light box', en)[0], /lightbox/);
  assert.match(ten('photocopier jammed', en)[0], /jam/);
  for (const cau of ['photocopy', 'photocopying', 'photocopiers', 'copier']) assert.deepEqual(ten(cau, en), ten('photocopier', en), cau);
});

test('mảng đang xem không có thì sang mọi mảng, không lấy bài lạc đề', () => {
  const inBat = bai.filter((a) => a.linhVuc === 'in-bat');
  const kq = tim('kẹt giấy', inBat, bai);
  assert.equal(kq.noi, 1);
  assert.match(kq.bai[0].title.toLowerCase(), /kẹt giấy/);
  assert.equal(tim('', inBat, bai).bai.length, inBat.length);
  assert.equal(tim('zzzz', inBat, bai).noi, -1);
  assert.deepEqual(tim('zzzz', inBat, bai).bai, []);
  assert.deepEqual(tim('zzzz giấy', bai).bai, []);
});
