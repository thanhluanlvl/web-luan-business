import { Download, ExternalLink } from 'lucide-react';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import RichText from '../components/RichText';
import { graph, useSeo } from '../lib/seo';
import { useGoi } from '../ngon-ngu/dung';
import './DownloadsPage.css';

const DanhSach = ({ items }) => {
  const { taiVe, moDrive } = useGoi().chu.taiPhanMem;
  return (
    <ul className="download-rows">
      {items.map(({ name, description, url, drive }) => {
        const Icon = drive ? ExternalLink : Download;
        const nhan = drive ? moDrive : taiVe;
        return (
          <li key={url}>
            <div>
              <h3>{name}</h3>
              <p><RichText text={description} /></p>
            </div>
            <a className="btn-outline" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${nhan}: ${name}`}><Icon size={18} aria-hidden="true" /> {nhan}</a>
          </li>
        );
      })}
    </ul>
  );
};

/* Danh sách phần mềm ở src/data/phanMem.js. */
const DownloadsPage = () => {
  const { chu: { chung, taiPhanMem: chu }, PHAN_MEM, RIENG, schema } = useGoi();
  useSeo({ title: chu.metaTitle, description: chu.metaDescription, path: '/download' });

  return (
    <>
      <PageHead title={chu.h1} lead={chu.dan} crumbs={[{ label: chung.download }]} actions={false} />
      <section className="section" id="downloads">
        <div className="container">
          <h2 className="visually-hidden">{chu.danhSach}</h2>
          <DanhSach items={PHAN_MEM} />

          <h2>{chu.rieng}</h2>
          <p className="download-note">{chu.riengChoAi}</p>
          <DanhSach items={RIENG} />

          <h2>{chu.congCu}</h2>
          <p className="download-tools">
            <Lien className="text-link" to="/pdf-tools">{chu.gopPdf}</Lien>
            <Lien className="text-link" to="/tai-tai-lieu">{chu.luuPdf}</Lien>
          </p>
        </div>
      </section>
      <JsonLd data={graph(schema.breadcrumbSchema([{ label: chung.download, to: '/download' }]))} />
    </>
  );
};

export default DownloadsPage;
