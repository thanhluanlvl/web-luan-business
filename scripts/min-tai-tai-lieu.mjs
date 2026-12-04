// Rút gọn các mã F12 thành 1 dòng cho nút dấu trang (bookmarklet). Chạy: node scripts/min-tai-tai-lieu.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { minifySync } from 'rolldown/utils';
for (const ten of ['taiTaiLieuF12', 'taiAmThanhF12']) {
  const src = readFileSync(`src/lib/${ten}.js`, 'utf8');
  const { code } = minifySync('a.js', src, { compress: true, mangle: true });
  const mot = code.trim().replace(/\n/g, ' ');
  writeFileSync(`src/lib/${ten}.min.js`, mot);
  console.log(ten, mot.length, 'ky tu');
}
