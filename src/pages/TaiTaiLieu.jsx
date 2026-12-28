import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Copy, FileDown, MousePointerClick, Music, Terminal } from 'lucide-react';
import JsonLd from '../components/JsonLd';
import PageHead from '../components/PageHead';
import { graph, useSeo } from '../lib/seo';
import { useGoi } from '../ngon-ngu/dung';
// Bản .min.js sinh bằng: node scripts/min-tai-tai-lieu.mjs (sửa bản .js rồi chạy lại)
import MA_TAI_LIEU from '../lib/taiTaiLieuF12.js?raw';
import GON_TAI_LIEU from '../lib/taiTaiLieuF12.min.js?raw';
import MA_AM_THANH from '../lib/taiAmThanhF12.js?raw';
import GON_AM_THANH from '../lib/taiAmThanhF12.min.js?raw';
import './TaiTaiLieu.css';

const CONG_CU = [
  {
    id: 'tai-lieu',
    icon: FileDown,
    nut: 'Tải tài liệu',
    tieuDe: 'Tải tài liệu PDF',
    moTa: 'Tài liệu chỉ cho xem, không có nút tải: lưu thành file PDF.',
    ma: MA_TAI_LIEU,
    gon: GON_TAI_LIEU,
    buoc: [
      'Mở trang tài liệu cần tải, chờ hiện trang đầu.',
      <>Bấm nút <b>Tải tài liệu</b> trên thanh dấu trang, chờ vài giây cho công cụ tự cuộn.</>,
      <>Nếu hộp <b>In</b> hiện ra: chọn máy in <b>“Lưu dưới dạng PDF”</b> rồi bấm <b>Lưu</b>.</>,
    ],
    noi: [
      ['Google Drive', 'File PDF chỉ cho xem, bị tắt nút tải: tự cuộn hết trang, ghép thành 1 file PDF.'],
      ['Studocu và trang tài liệu dạng HTML', 'Gom đủ các trang được xem, giữ chữ thật, lưu PDF qua hộp In.'],
      ['Trang xem PDF (pdf.js)', 'Lấy nguyên file PDF gốc, không giảm chất lượng.'],
      ['Trang có link tài liệu', 'Tìm mọi link .pdf .doc .xls .ppt .zip… rồi tải hết một lượt.'],
    ],
  },
  {
    id: 'bai-hat',
    icon: Music,
    nut: 'Tải bài hát',
    tieuDe: 'Tải bài hát / video đang phát',
    moTa: 'Lưu bài nhạc đang nghe trên trình duyệt (Suno, trang nhạc, video…).',
    ma: MA_AM_THANH,
    gon: GON_AM_THANH,
    buoc: [
      <>Mở trang bài hát, bấm <b>Play</b> nghe thử 1 giây.</>,
      <>Bấm nút <b>Tải bài hát</b> trên thanh dấu trang.</>,
      <>Có file gốc thì tải ngay; nếu không, công cụ <b>ghi âm từ đầu tới cuối bài</b>. Để bài chạy hết, đừng tua, góc màn hình có nút <b>Dừng &amp; lưu</b>.</>,
    ],
    noi: [
      ['Suno và trang nhạc có file thật', 'Tải thẳng file gốc .mp3/.m4a, không mất chất lượng, xong ngay.'],
      ['Trình phát dạng luồng', 'Ghi âm kỹ thuật số trực tiếp trong lúc phát, lưu file .webm.'],
    ],
  },
];

const NutKeo = ({ cc }) => {
  const ref = useRef(null);
  // React chặn href "javascript:" nên gắn thẳng vào thẻ a
  useEffect(() => {
    if (ref.current) ref.current.setAttribute('href', 'javascript:' + encodeURIComponent(cc.gon.trim()));
  }, [cc]);
  const Icon = cc.icon;
  return (
    <a
      ref={ref}
      className="ttl-drag"
      href="#keo-len-thanh-dau-trang"
      onClick={(e) => { e.preventDefault(); alert('Đừng bấm ở đây. Hãy KÉO nút này thả lên thanh dấu trang của trình duyệt.'); }}
      draggable="true"
    >
      <Icon size={20} /> {cc.nut}
    </a>
  );
};

const NutChep = ({ ma, nhan = 'Chép mã F12', daXong = 'Đã chép mã', phu = false }) => {
  const [daChep, setDaChep] = useState(false);
  const chep = async () => {
    try {
      await navigator.clipboard.writeText(ma);
    } catch {
      const t = document.createElement('textarea');
      t.value = ma; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }
    setDaChep(true);
    setTimeout(() => setDaChep(false), 2500);
  };
  return (
    <button type="button" className={phu ? 'ttl-copy-link' : 'btn-primary ttl-copy'} onClick={chep}>
      {daChep ? <><Check size={18} /> {daXong}</> : <><Copy size={18} /> {nhan}</>}
    </button>
  );
};

const TaiTaiLieu = () => {
  const { schema } = useGoi();
  useSeo({
    title: 'Công cụ tải tài liệu của tiệm',
    description: 'Nút gắn trên thanh dấu trang để lưu tài liệu anh chị đang mở thành PDF, chạy ngay trên máy mình. Chỉ dùng cho tài liệu của mình hoặc đã được chủ cho phép.',
    path: '/tai-tai-lieu',
    noindex: true,
  });

  return (
    <>
      <PageHead
        title="Tải tài liệu, bài hát từ trình duyệt"
        lead="Thêm một nút vào trình duyệt, mở trang rồi bấm là có tệp. Chỉ dùng cho tài liệu, bài hát của mình hoặc đã được chủ cho phép. Công cụ này dùng trên máy tính, điện thoại chưa dùng được."
        crumbs={[{ label: 'Tải tài liệu, bài hát' }]}
        actions={false}
      />

      <section className="section ttl-section">
        <div className="container">
          <div className="ttl-card ttl-intro">
            <h2><Bookmark size={22} /> Cài nút một lần, dùng mãi</h2>
            <ol className="ttl-steps">
              <li>Bấm <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> để hiện thanh dấu trang.</li>
              <li><b>Kéo</b> nút cam của công cụ cần dùng (bên dưới) thả lên thanh dấu trang.</li>
            </ol>
            <div className="ttl-drag-wrap">
              {CONG_CU.map((cc) => <NutKeo key={cc.id} cc={cc} />)}
              <span className="ttl-drag-hint"><MousePointerClick size={16} /> giữ chuột và kéo lên</span>
            </div>
            <div className="ttl-fallback">
              <p><b>Kéo không được?</b> Cài tay, trình duyệt nào cũng làm được:</p>
              <ol className="ttl-steps">
                <li>Bấm nút chép link của công cụ cần dùng:
                  <span className="ttl-copy-row">
                    {CONG_CU.map((cc) => (
                      <NutChep key={cc.id} ma={'javascript:' + encodeURIComponent(cc.gon.trim())} nhan={`Chép link “${cc.nut}”`} daXong="Đã chép, dán vào ô URL" phu />
                    ))}
                  </span>
                </li>
                <li><b>Chuột phải</b> vào thanh dấu trang rồi chọn <b>Thêm trang…</b> (Add page…).</li>
                <li>Ô <b>Tên</b>: gõ <i>Tải tài liệu</i> (hoặc <i>Tải bài hát</i>). Ô <b>URL</b>: bấm <kbd>Ctrl</kbd> + <kbd>V</kbd> dán link vừa chép rồi bấm <b>Lưu</b>.</li>
              </ol>
            </div>
          </div>

          <div className="ttl-tools">
            {CONG_CU.map((cc) => {
              const Icon = cc.icon;
              return (
                <article className="ttl-card ttl-main" key={cc.id} id={cc.id}>
                  <h2><Icon size={22} /> {cc.tieuDe}</h2>
                  <p className="ttl-lead">{cc.moTa}</p>
                  <h3>Cách dùng</h3>
                  <ol className="ttl-steps">
                    {cc.buoc.map((b, i) => <li key={i}>{b}</li>)}
                  </ol>
                  <h3>Dùng được ở đâu</h3>
                  <ul className="ttl-support">
                    {cc.noi.map(([ten, mo]) => (
                      <li key={ten}><Check size={18} /><span><b>{ten}</b>{mo}</span></li>
                    ))}
                  </ul>
                  <div className="ttl-f12">
                    <p><Terminal size={16} /> Không dùng được nút? Mở trang, bấm <kbd>F12</kbd>, chọn <b>Console</b>, dán mã rồi <kbd>Enter</kbd> (Chrome báo chặn dán thì gõ <code>allow pasting</code> trước).</p>
                    <NutChep ma={cc.ma} />
                  </div>
                </article>
              );
            })}
          </div>

          <p className="ttl-note">
            Công cụ chạy ngay trên máy anh chị, không gửi gì đi đâu. Chỉ lấy được những gì trang web cho xem, cho nghe;
            trang bị khóa thì bỏ qua. Chỉ dùng cho tài liệu, bài hát của mình hoặc đã được chủ cho phép.
            Cần in, đóng quyển tài liệu vừa tải? Gọi hoặc nhắn Zalo cho tiệm.
          </p>
        </div>
      </section>
      <JsonLd data={graph(schema.breadcrumbSchema([{ label: 'Tải tài liệu, bài hát', to: '/tai-tai-lieu' }]))} />
    </>
  );
};

export default TaiTaiLieu;
