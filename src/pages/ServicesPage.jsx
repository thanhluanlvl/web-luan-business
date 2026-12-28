import ContactBand from '../components/ContactBand';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import Photo from '../components/Photo';
import RichText from '../components/RichText';
import { graph, useSeo } from '../lib/seo';
import { useGoi } from '../ngon-ngu/dung';
import './ServicesPage.css';

const ServicesPage = () => {
  const { chu: { chung, danhSachDichVu: chu }, DICH_VU, schema } = useGoi();
  // Trang gom của mảng sửa máy (chung: true) nhắc trong lời dẫn, không xếp thành một dòng riêng
  const dong = DICH_VU.filter((page) => !page.chung);
  useSeo({ title: chu.metaTitle, description: chu.metaDescription, path: '/dich-vu' });

  return (
    <>
      <PageHead
        title={chu.h1}
        lead={chu.dan}
        crumbs={[{ label: chung.dichVu }]}
      />
      <section className="section">
        <ul className="container service-rows">
          {dong.map((page) => (
            <li key={page.slug}>
              <Lien to={`/${page.slug}`} className="service-row-photo" tabIndex={-1} aria-hidden="true">
                <Photo src={page.image} alt="" position={page.imagePosition} sizes="(max-width: 700px) 92vw, 340px" />
              </Lien>
              <div>
                <h2><Lien to={`/${page.slug}`}><RichText text={page.tenDichVu} /></Lien></h2>
                <p><RichText text={page.tomTat} /></p>
                <small>{chu.vung[page.vung]}</small>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
      <JsonLd data={graph(schema.businessSchema(), schema.breadcrumbSchema([{ label: chung.dichVu, to: '/dich-vu' }]))} />
    </>
  );
};

export default ServicesPage;
