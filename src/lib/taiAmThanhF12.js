// TẢI BÀI HÁT / VIDEO ĐANG PHÁT — dán vào Console (F12) hoặc bấm nút dấu trang.
// 1) Trình phát có link file thật (Suno, trang nhạc thường) → tải thẳng file gốc, không mất chất lượng.
// 2) Không lấy được file (link blob/luồng, bị chặn) → ghi âm kỹ thuật số trong lúc phát từ đầu tới cuối.
(async () => {
  const ds = [...document.querySelectorAll('audio, video')].filter(m => m.currentSrc || m.srcObject);
  if (!ds.length) return alert('❌ Chưa thấy bài nào. Hãy bấm Play nghe thử 1 giây rồi chạy lại.');
  const m = ds.find(x => !x.paused) || document.getElementById('active-audio-play') ||
    ds.sort((a, b) => (b.duration || 0) - (a.duration || 0))[0];
  const laVideo = m.tagName === 'VIDEO' && m.videoWidth > 0;
  const ten = (document.title || 'bai_hat').replace(/\s*[|–-]\s*(Suno|YouTube).*$/i, '')
    .replace(/[\\/:*?"<>|]/g, '_').trim() || 'bai_hat';
  const luu = (blob, name) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };

  // ---------- 1) Tải thẳng file gốc ----------
  const src = m.currentSrc;
  if (src && /^https?:/.test(src)) {
    try {
      console.log('⬇️ Tải thẳng file gốc:', src);
      const r = await fetch(src);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const b = await r.blob();
      if (b.size < 50000) throw new Error('file quá nhỏ (' + b.size + ' byte) — có thể chỉ là một đoạn');
      const duoi = (src.split(/[?#]/)[0].match(/\.(mp3|m4a|aac|wav|ogg|opus|flac|webm|mp4)$/i) || [])[1] ||
        ({ 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'audio/wav': 'wav', 'audio/ogg': 'ogg', 'video/mp4': 'mp4', 'video/webm': 'webm' }[b.type.split(';')[0]]) || 'mp3';
      luu(b, ten + '.' + duoi);
      return alert('✅ Đã tải file gốc: ' + ten + '.' + duoi);
    } catch (e) {
      console.warn('Không tải thẳng được (' + e.message + ') → chuyển sang ghi âm trong lúc phát.');
    }
  }

  // ---------- 2) Ghi âm trong lúc phát ----------
  let stream;
  try { stream = m.captureStream ? m.captureStream() : m.mozCaptureStream(); }
  catch (e) { return alert('❌ Trang này chặn ghi âm: ' + e.message); }
  const kieu = [laVideo ? 'video/webm;codecs=vp9,opus' : 'audio/webm;codecs=opus', laVideo ? 'video/webm' : 'audio/webm']
    .find(t => MediaRecorder.isTypeSupported(t));
  const rec = new MediaRecorder(laVideo ? stream : new MediaStream(stream.getAudioTracks()), kieu ? { mimeType: kieu, audioBitsPerSecond: 256000 } : undefined);
  const chunks = [];
  rec.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

  // Bảng nhỏ góc màn hình: thời gian + nút Dừng
  const bang = document.createElement('div');
  bang.style.cssText = 'position:fixed;z-index:2147483647;right:16px;bottom:16px;background:#3b2416;color:#fff;font:600 14px/1.4 system-ui,sans-serif;padding:12px 14px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center';
  const chu = document.createElement('span');
  const nut = document.createElement('button');
  nut.textContent = 'Dừng & lưu';
  nut.style.cssText = 'background:#c2410c;color:#fff;border:0;border-radius:8px;padding:6px 12px;font:inherit;cursor:pointer';
  bang.append(chu, nut); document.body.appendChild(bang);
  const mm = s => (s = Math.max(0, Math.floor(s || 0)), Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'));
  const dongHo = setInterval(() => { chu.textContent = '🔴 Đang ghi ' + mm(m.currentTime) + ' / ' + mm(m.duration); }, 300);

  let xong = false;
  const dung = () => { if (xong) return; xong = true; clearInterval(dongHo); bang.remove(); if (rec.state !== 'inactive') rec.stop(); };
  rec.onstop = () => {
    const b = new Blob(chunks, { type: laVideo ? 'video/webm' : 'audio/webm' });
    luu(b, ten + '.webm');
    alert('✅ Đã ghi xong: ' + ten + '.webm (' + (b.size / 1048576).toFixed(1) + ' MB) — xem thư mục Downloads.');
  };
  nut.onclick = () => { m.pause(); dung(); };
  m.addEventListener('ended', dung, { once: true });

  m.loop = false;
  m.currentTime = 0;
  rec.start(1000);
  await m.play().catch(() => {});
  console.log('🔴 Đang ghi âm kỹ thuật số trực tiếp... (để bài chạy hết, đừng tua)');
})();
