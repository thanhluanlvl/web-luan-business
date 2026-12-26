import { useEffect, useState } from 'react';
import { Download, HardDriveDownload, ShieldCheck } from 'lucide-react';
import useSeoMeta from '../lib/useSeoMeta';
import PageHero from '../components/PageHero';
import './Home.css';
import './Pages.css';

const API_BASE = import.meta.env.DEV ? 'http://localhost:3001' : '';

// Phần mềm của tiệm: link tải ngắn trên VPS, file nén .zip (EXE trần hay bị chặn).
const SHOP_SOFTWARE = [
  {
    id: 'ai-tro-ly-linh',
    name: 'Trợ lý AI cho máy',
    description: 'Cài và đăng nhập 1 lần để trợ lý AI của tiệm dùng chính tài khoản Claude / ChatGPT sẵn có trên máy bạn xử lý công việc giúp bạn. Cần tài khoản AI trả phí.',
    url: 'https://rustdesk.suamayinanduong.com/ai',
    tag: 'Cài 1 lần',
  },
  {
    id: 'ricoh-scan-setup',
    name: 'Ricoh Scan Setup',
    description: 'Tự cài Scan về máy tính và cài máy in cho máy photocopy Ricoh, chỉ cần nhập IP máy. Miễn phí.',
    url: 'https://rustdesk.suamayinanduong.com/ricoh',
  },
  {
    id: 'ricoh-counter-agent',
    name: 'Agent đọc counter Ricoh',
    description: 'Tự đọc số counter máy photocopy Ricoh trong mạng LAN và gửi về tiệm mỗi ngày. Cài bằng mật khẩu do tiệm cấp.',
    url: 'https://rustdesk.suamayinanduong.com/counter',
  },
  {
    id: 'chuyen-so-thanh-chu',
    name: 'Chuyển số thành chữ cho Excel',
    description: 'Hàm =VND() đọc số tiền thành chữ tiếng Việt, thay vnTools: chạy được Office 32-bit và 64-bit, hết lỗi regAPI và #NAME?. Bảng tính cũ không phải sửa.',
    url: 'https://rustdesk.suamayinanduong.com/chuyenso',
    tag: 'Thay vnTools',
  },
  {
    id: 'it-helpdesk',
    name: 'IT HelpDesk',
    description: 'Cài để tiệm hỗ trợ sửa máy tính, máy in từ xa nhanh chóng.',
    url: 'https://rustdesk.suamayinanduong.com/hd',
  },
];

const driveLabels = (type) => {
  if (type === 'folder') return { type: 'Thư mục Google Drive', action: 'Mở thư mục' };
  if (type === 'file') return { type: 'File Google Drive', action: 'Mở file' };
  return { type: 'Link Google Drive', action: 'Mở Drive' };
};

const DownloadsPage = () => {
  useSeoMeta({
    title: 'Download phần mềm cài đặt máy tính, máy in | Nguyễn Thành Luân',
    description: 'Tải IT HelpDesk hỗ trợ từ xa, Ricoh Scan Setup và các phần mềm cài đặt cần thiết cho máy tính, máy in, photocopy.',
    url: 'https://suamayinanduong.com/download',
  });

  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/downloads`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Không tải được danh sách.');
        return data;
      })
      .then((data) => setDownloads(data.downloads || []))
      .catch((e) => setError(e.message || 'Không tải được danh sách.'))
      .finally(() => setLoading(false));
  }, []);

  const shop = SHOP_SOFTWARE;
  const more = downloads;

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Kho cài đặt nhanh"
        title="Download phần mềm"
        lead="Công cụ của tiệm và các phần mềm cần thiết đã chọn lọc, tải về cài nhanh trên mọi máy tính."
        crumb="Download"
      />

      <section id="downloads" className="section downloads-section">
        <div className="container">
          {shop.length > 0 && (
            <>
              <h2 className="downloads-group-title">Phần mềm của tiệm</h2>
              <div className="downloads-grid">
                {shop.map((item) => (
                  <article className="software-card is-shop" key={item.id}>
                    <span className="software-icon"><HardDriveDownload size={24} /></span>
                    <div className="software-copy">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <div className="software-card-footer">
                      <span><ShieldCheck size={15} /> {item.tag || 'File nén .zip'}</span>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">Tải về <Download size={17} /></a>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {loading && <div className="downloads-state">Đang tải kho phần mềm…</div>}
          {!loading && error && <div className="downloads-state error">{error}</div>}
          {!loading && !error && more.length > 0 && (
            <>
              <h2 className="downloads-group-title">Thư viện phần mềm</h2>
              <div className="downloads-grid">
                {more.map((item) => (
                  <article className="software-card" key={item.id}>
                    <span className="software-icon"><HardDriveDownload size={24} /></span>
                    <div className="software-copy">
                      <h3>{item.name}</h3>
                      <p>{item.description || 'Phần mềm hỗ trợ cài đặt dành cho máy tính.'}</p>
                    </div>
                    <div className="software-card-footer">
                      <span><ShieldCheck size={15} /> {driveLabels(item.resource_type).type}</span>
                      <a href={`${API_BASE}/api/downloads?action=download&id=${item.id}`} target="_blank" rel="noopener noreferrer">
                        {driveLabels(item.resource_type).action} <Download size={17} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default DownloadsPage;
