import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import ArticleList from '../components/ArticleList';
import ContactBand from '../components/ContactBand';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import { ZALO_URL } from '../lib/contact';
import { graph, useSeo } from '../lib/seo';
import { boDau } from '../lib/text';
import { tim } from '../lib/tim';
import { useGoi } from '../ngon-ngu/dung';
import './LibraryPage.css';

const SO_BAI_MOI_MANG = 6;
const baiCua = (MUC_LUC, id) => (id === 'tat-ca' ? MUC_LUC : MUC_LUC.filter((a) => a.linhVuc === id));

/* Thư viện bài viết: mỗi mảng một địa chỉ riêng, thêm ô tìm không cần gõ dấu. */
const LibraryPage = ({ id }) => {
  const { chu: { chung, thuVien: chu }, DICH_VU, LINH_VUC, MUC_LUC, THU_VIEN, schema } = useGoi();
  const page = THU_VIEN[id];
  const field = LINH_VUC[id];
  const tabs = useMemo(() => Object.entries(THU_VIEN).map(([ma, item]) => ({ ma, ...item, bai: baiCua(MUC_LUC, ma) })), [MUC_LUC, THU_VIEN]);
  const [query, setQuery] = useState('');
  const dai = useRef(null);

  // Điện thoại: kéo sẵn dải tab cho mục đang xem nằm trong màn hình
  useEffect(() => {
    const keo = () => {
      const muc = dai.current?.querySelector('[aria-current]');
      if (muc) dai.current.scrollLeft = muc.offsetLeft - (dai.current.clientWidth - muc.offsetWidth) / 2;
    };
    keo();
    document.fonts?.ready.then(keo); // phông về muộn làm các tab dài ra
  }, [id]);

  const inField = tabs.find((tab) => tab.ma === id).bai;
  // Mảng đang xem không có thì tìm sang mọi mảng
  const { bai: found, noi, gan } = useMemo(() => tim(query, inField, MUC_LUC), [MUC_LUC, inField, query]);
  // Gõ đúng việc tiệm nhận làm thì chỉ luôn sang trang dịch vụ, kể cả khi chưa có bài viết về việc đó
  const dangTim = /[a-z0-9]/.test(boDau(query));
  const viec = useMemo(() => DICH_VU.map((p) => ({ to: `/${p.slug}`, title: p.tenDichVu, excerpt: p.tomTat, category: p.crumb })), [DICH_VU]);
  const dichVu = useMemo(() => {
    const kq = dangTim ? tim(query, viec) : { saiDau: true };
    if (kq.saiDau) return [];
    if (!kq.gan) return kq.bai.filter((p) => kq.du.includes(p)).slice(0, 2);
    // Chỉ khớp vài chữ thì phải là trang mà một trong ba bài đầu trỏ tới
    return kq.bai.filter((p) => !found.length || found.slice(0, 3).some((a) => a.serviceLink?.to === p.to)).slice(0, 1);
  }, [dangTim, found, query, viec]);

  const chia = id === 'tat-ca' && !dangTim;
  // Thư viện chung: mỗi mảng vài bài đứng đầu, còn lại mở trang của mảng đó
  const nhomBai = tabs.filter((tab) => tab.ma !== 'tat-ca').map((tab) => ({ ...tab, tong: tab.bai.length, bai: tab.bai.slice(0, SO_BAI_MOI_MANG) }));
  const listed = id === 'tat-ca' ? nhomBai.flatMap((nhom) => nhom.bai) : inField;

  useSeo({ title: page.metaTitle, description: page.metaDescription, path: page.to });

  const crumbs = [{ label: chung.baiViet, to: '/kien-thuc' }, ...(field ? [{ label: field.tenBai, to: page.to }] : [])];

  return (
    <>
      <PageHead title={page.title} lead={page.lead} crumbs={crumbs.map((c, i) => (i === crumbs.length - 1 ? { label: c.label } : c))} actions={false} />

      <section className="section library">
        <div className="container">
          <div className="library-bar">
            <nav aria-label={chu.linhVuc} ref={dai}>
              <ul>
                {tabs.map((tab) => (
                  <li key={tab.ma}>
                    <Lien to={tab.to} aria-current={tab.ma === id ? 'page' : undefined}>{tab.tab || tab.label} <span>{tab.bai.length}</span></Lien>
                  </li>
                ))}
              </ul>
            </nav>
            <label className="library-search">
              <Search size={19} aria-hidden="true" />
              <span className="visually-hidden">{chu.tim}</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={chu.viDu(chu.goiY[id] || chu.goiY.chung)} />
            </label>
          </div>

          <p className="visually-hidden" role="status">{query ? chu.khop(found.length) : ''}</p>
          {chia && nhomBai.map((nhom) => (
            <section className="library-group" key={nhom.ma} aria-labelledby={`mang-${nhom.ma}`}>
              <div className="library-group-head">
                <h2 id={`mang-${nhom.ma}`}>{nhom.label}</h2>
                {nhom.tong > nhom.bai.length && <Lien className="text-link" to={nhom.to}>{chu.xemCa(nhom.tong)}</Lien>}
              </div>
              <ArticleList articles={nhom.bai} kieu="hai-cot" />
            </section>
          ))}
          {dichVu.length > 0 && (
            <p className="library-note library-service">
              <span>{chu.lamNgay}</span>
              {dichVu.map((p) => <Lien key={p.to} className="text-link" to={p.to}>{p.category}</Lien>)}
            </p>
          )}
          {(gan || noi === 1) && <p className="library-note">{gan ? chu.ganDung : chu.mucKhac}</p>}
          {!chia && found.length > 0 && <ArticleList articles={found} headingLevel="h2" />}
          {found.length === 0 && <p className="library-empty">{chu.khongCo(query)}<a className="text-link" href={ZALO_URL} target="_blank" rel="noopener noreferrer">{chu.nhanHoi}</a>.</p>}

          {field && !dichVu.length && (
            <p className="block-more">{chu.lamNgay}<Lien className="text-link" to={field.trang}>{field.tenTrang}</Lien>.</p>
          )}
        </div>
      </section>

      <ContactBand />
      <JsonLd data={graph(
        schema.listSchema({ name: page.title, description: page.metaDescription, path: page.to, articles: listed }),
        schema.breadcrumbSchema(crumbs),
      )} />
    </>
  );
};

export default LibraryPage;
