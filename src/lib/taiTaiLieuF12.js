// TẢI PDF / TÀI LIỆU TỪ TRÌNH DUYỆT — dán vào Console (F12 → Console) rồi Enter.
// Thứ tự thử: (A) trình xem pdf.js → lấy nguyên file gốc; (B) trang là file PDF;
// (C) trang hiện ảnh/canvas từng trang (Google Drive bị chặn tải, các trang xem tài liệu) → cuộn, chụp, ghép PDF;
// (D) Google Drive /file/d/ID → thử link tải thẳng; (E) link/khung nhúng .pdf .doc .xls ... → tải hết.
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const ten = (document.title || 'tai_lieu')
    .replace(/ - Google (Drive|Tài liệu|Docs)$/i, '')
    .replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|]/g, '_').trim() || 'tai_lieu';
  const luu = (blob, name) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  const napJs = src => new Promise((ok, loi) => {
    const s = document.createElement('script');
    let url = src;
    if (window.trustedTypes && trustedTypes.createPolicy) {
      try { url = trustedTypes.createPolicy('tl' + Date.now(), { createScriptURL: x => x }).createScriptURL(src); } catch (e) {}
    }
    s.src = url; s.onload = ok; s.onerror = loi; document.head.appendChild(s);
  });

  // Gom cửa sổ: trang chính + mọi khung (iframe) cùng tên miền
  const cuaSo = [];
  const gom = w => {
    try { void w.document.body; cuaSo.push(w); } catch (e) { return; }
    for (let i = 0; i < w.frames.length; i++) gom(w.frames[i]);
  };
  gom(window);
  const tatCa = sel => cuaSo.flatMap(w => { try { return [...w.document.querySelectorAll(sel)]; } catch (e) { return []; } });

  // ---------- A) Trình xem pdf.js (rất nhiều trang tài liệu dùng) ----------
  for (const w of cuaSo) {
    const app = w.PDFViewerApplication;
    if (app && app.pdfDocument) {
      const data = await app.pdfDocument.getData();
      luu(new Blob([data], { type: 'application/pdf' }), ten + '.pdf');
      return console.log('✅ Lấy nguyên file gốc từ pdf.js:', ten + '.pdf');
    }
  }

  // ---------- B) Trang đang mở chính là file PDF ----------
  if (document.contentType === 'application/pdf') {
    luu(await (await fetch(location.href)).blob(), ten + '.pdf');
    return console.log('✅ Đã tải PDF đang mở');
  }

  // ---------- B2) Trang dựng bằng HTML (pdf2htmlEX: Studocu, nhiều trang tài liệu) → in ra PDF, giữ chữ thật ----------
  const trangHtml = () => [...document.querySelectorAll('.pf')].filter(p => p.offsetWidth > 200 && p.offsetHeight > 200);
  if (trangHtml().length) {
    console.log('📄 Trang dạng HTML (' + trangHtml().length + ' trang) — đang cuộn để nạp đủ nội dung (đừng bấm gì)...');
    const ban = new Map(); // thứ tự -> bản sao trang (trang nạp khi hiện, cuộn qua là bị gỡ → chụp ngay)
    const daNap = p => {
      const pc = p.querySelector('.pc');
      return pc && getComputedStyle(pc).display !== 'none' &&
        (p.innerText.trim().length > 0 || pc.children.length > 1) &&
        [...p.querySelectorAll('img')].every(im => im.complete && im.naturalWidth > 0);
    };
    const tong = trangHtml().length;
    for (let i = 0; i < tong; i++) {
      trangHtml()[i].scrollIntoView({ block: 'center' });
      for (let k = 0; k < 40 && !daNap(trangHtml()[i]); k++) await sleep(250);
      await sleep(300);
      if (daNap(trangHtml()[i])) ban.set(i, trangHtml()[i].cloneNode(true));
      console.log('   đã nạp', ban.size, '/', tong);
    }
    if (ban.size < tong) console.warn('⚠️ Có', tong - ban.size, 'trang chưa nạp được (có thể bị khoá) — bỏ qua.');
    const p0 = trangHtml()[0];
    const ngang = p0.offsetWidth > p0.offsetHeight;
    // vừa khổ A4 (px CSS), chừa 2px để không tràn sang trang trắng
    const zoom = Math.min((ngang ? 1120 : 791) / p0.offsetWidth, (ngang ? 791 : 1120) / p0.offsetHeight);
    document.getElementById('tl-in')?.remove(); document.getElementById('tl-css')?.remove();
    const hop = document.createElement('div');
    hop.id = 'tl-in';
    // giữ class các lớp bọc ngoài để CSS của trang vẫn áp
    let vo = hop;
    const boc = []; for (let e = p0.parentElement; e && e !== document.body; e = e.parentElement) if (e.className && typeof e.className === 'string') boc.unshift(e.className);
    boc.slice(-3).forEach(c => { const d = document.createElement('div'); d.className = c; d.style.cssText = 'transform:none;width:auto;height:auto;position:static;overflow:visible;opacity:1;visibility:visible;filter:none'; vo.appendChild(d); vo = d; });
    [...ban.keys()].sort((a, b) => a - b).forEach(i => {
      const p = ban.get(i);
      p.style.cssText += `;zoom:${zoom};margin:0;box-shadow:none;border:0;break-after:page;page-break-after:always;position:relative;transform:none;filter:none;opacity:1;visibility:visible`;
      vo.appendChild(p);
    });
    const css = document.createElement('style');
    css.id = 'tl-css';
    css.textContent = `#tl-in{display:none}
@media print{@page{size:A4 ${ngang ? 'landscape' : 'portrait'};margin:0}
html,body{margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;background:#fff!important}
body>*:not(#tl-in){display:none!important}#tl-in{display:block!important}
#tl-in *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
    document.head.appendChild(css);
    document.body.appendChild(hop);
    console.log('✅ Đã gom', ban.size, 'trang. Hộp In mở ra → Máy in chọn "Lưu dưới dạng PDF" → Lưu.');
    if (!window.__khongIn) window.print();
    return;
  }

  // ---------- C) Trang hiển thị ảnh / canvas từng trang ----------
  const laTrang = el => {
    const r = el.getBoundingClientRect();
    if (r.width < 250 || r.height < 250) return false;
    if (el.tagName === 'CANVAS') return el.width >= 300;
    return el.naturalWidth >= 300 && (el.src.startsWith('blob:') || el.src.startsWith('data:') || /viewer|page|img\?|pdf/i.test(el.src));
  };
  const phanTuTrang = () => tatCa('img, canvas').filter(laTrang);
  if (phanTuTrang().length) {
    const mau = phanTuTrang()[0];
    const w0 = mau.ownerDocument.defaultView;
    // khung cuộn: tổ tiên gần nhất cuộn được, không có thì cả trang
    let khung = mau.parentElement;
    while (khung && !(khung.scrollHeight > khung.clientHeight + 50 && /(auto|scroll)/.test(w0.getComputedStyle(khung).overflowY))) khung = khung.parentElement;
    khung = khung || mau.ownerDocument.scrollingElement;
    console.log('📄 Thấy trang dạng ảnh — đang cuộn để nạp đủ trang (đừng bấm gì)...');
    const trang = new Map(); // khoá -> {y, data, w, h}
    let canhBao = false;
    const chup = () => {
      for (const el of phanTuTrang()) {
        const y = Math.round(el.getBoundingClientRect().top + khung.scrollTop);
        const khoa = el.tagName === 'IMG' ? el.src : 'cv' + y;
        if (trang.has(khoa)) continue;
        if (el.tagName === 'IMG' && !el.complete) continue;
        try {
          const c = document.createElement('canvas');
          c.width = el.naturalWidth || el.width; c.height = el.naturalHeight || el.height;
          c.getContext('2d').drawImage(el, 0, 0);
          trang.set(khoa, { y, data: c.toDataURL('image/jpeg', 0.92), w: c.width, h: c.height });
        } catch (e) { if (!canhBao) { canhBao = true; console.warn('⚠️ Ảnh bị chặn chụp (khác tên miền):', e.message); } }
      }
    };
    khung.scrollTop = 0; await sleep(1000);
    let dungYen = 0, truoc = -1;
    while (dungYen < 4) {
      chup();
      khung.scrollTop += khung.clientHeight * 0.6;
      await sleep(800);
      if (khung.scrollTop === truoc) dungYen++; else dungYen = 0;
      truoc = khung.scrollTop;
      console.log('   đã lấy', trang.size, 'trang');
    }
    await sleep(1500); chup();
    const ds = [...trang.values()].sort((a, b) => a.y - b.y);
    if (ds.length) {
      console.log('🧩 Ghép', ds.length, 'trang thành PDF...');
      try {
        if (!window.jspdf) await napJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
        const { jsPDF } = window.jspdf;
        let pdf;
        for (const p of ds) {
          const huong = p.w > p.h ? 'l' : 'p';
          if (!pdf) pdf = new jsPDF({ orientation: huong, unit: 'px', format: [p.w, p.h], hotfixes: ['px_scaling'] });
          else pdf.addPage([p.w, p.h], huong);
          pdf.addImage(p.data, 'JPEG', 0, 0, p.w, p.h);
        }
        pdf.save(ten + '.pdf');
        return console.log('✅ Xong:', ten + '.pdf', '(' + ds.length + ' trang)');
      } catch (e) {
        console.warn('⚠️ Không nạp được thư viện PDF, tải từng trang JPG.', e);
        for (let i = 0; i < ds.length; i++) {
          luu(await (await fetch(ds[i].data)).blob(), `${ten}_trang_${String(i + 1).padStart(3, '0')}.jpg`);
          await sleep(300);
        }
        return console.log('✅ Đã tải', ds.length, 'ảnh trang');
      }
    }
  }

  // ---------- D) Google Drive: thử link tải thẳng ----------
  const id = (location.href.match(/\/d\/([\w-]{20,})/) || location.href.match(/[?&]id=([\w-]{20,})/) || [])[1];
  if (id && /google\.com/.test(location.host)) {
    console.log('🔗 Thử tải thẳng từ Drive...');
    const a = document.createElement('a');
    a.href = `https://drive.google.com/uc?export=download&id=${id}`; a.target = '_blank';
    document.body.appendChild(a); a.click(); a.remove();
    console.log('👉 Nếu tab mới báo bị chặn tải: kéo trình xem cho hiện trang tài liệu rồi chạy lại mã này.');
  }

  // ---------- E) Link / khung nhúng tài liệu ----------
  const duoi = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|rtf|txt|csv|zip|rar|7z)(\?|#|$)/i;
  const ds = new Set();
  tatCa('a[href]').forEach(a => { if (duoi.test(a.href) || a.hasAttribute('download')) ds.add(a.href); });
  tatCa('embed[src],iframe[src],object[data]').forEach(e => {
    const u = e.src || e.data; if (u && (duoi.test(u) || /pdf/i.test(e.type || ''))) ds.add(u);
  });
  const list = [...ds].filter(u => /^https?:|^blob:/.test(u));
  if (!list.length) {
    if (id) return;
    // In chẩn đoán để gửi lại cho Linh
    const khungLa = [...document.querySelectorAll('iframe')].map(f => f.src).filter(Boolean);
    return console.log('❌ Không thấy tài liệu. CHẨN ĐOÁN (chụp gửi Zalo 0966.228.133):', JSON.stringify({
      url: location.href, so_img: tatCa('img').length, so_canvas: tatCa('canvas').length,
      img_lon: tatCa('img').filter(i => i.naturalWidth >= 300).slice(0, 5).map(i => i.src.slice(0, 80)),
      iframe_khac_ten_mien: khungLa.filter(s => { try { return new URL(s).origin !== location.origin; } catch (e) { return false; } }).slice(0, 5)
    }, null, 1));
  }
  console.log('📎 Tìm thấy', list.length, 'tài liệu:\n' + list.join('\n'));
  if (!confirm(`Tải ${list.length} tài liệu?`)) return;
  for (const u of list) {
    let name = decodeURIComponent(u.split(/[?#]/)[0].split('/').pop() || 'tai_lieu');
    try {
      const r = await fetch(u, { credentials: 'include' });
      if (!r.ok) throw new Error(r.status);
      const m = (r.headers.get('content-disposition') || '').match(/filename\*?=(?:UTF-8'')?"?([^";]+)/i);
      if (m) name = decodeURIComponent(m[1]);
      luu(await r.blob(), name);
      console.log('✅', name);
    } catch (e) {
      const a = document.createElement('a'); a.href = u; a.download = name; a.target = '_blank';
      document.body.appendChild(a); a.click(); a.remove();
      console.log('↗️ mở trực tiếp:', name);
    }
    await sleep(400);
  }
})();
