import ContactActions from '../components/ContactActions';
import JsonLd from '../components/JsonLd';
import PageHead from '../components/PageHead';
import { BUSINESS_NAME, EMAIL, FACEBOOK_URL, MAP_URL, mapEmbed, PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import { graph, useSeo } from '../lib/seo';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './ContactPage.css';

const ContactPage = () => {
  const { ma, chu: { chung, muc, trangLienHe: chu }, tiem, schema } = useGoi();
  useSeo({ title: chu.metaTitle, description: chu.metaDescription, path: '/lien-he' });

  return (
    <>
      <PageHead
        title={chu.h1}
        lead={chu.dan}
        crumbs={[{ label: chung.lienHe }]}
        actions={false}
      />
      <section className="section">
        <div className="container visit">
          <div>
            <dl>
              <div><dt>{muc.dienThoai}</dt><dd><a href={PHONE_TEL}>{PHONE_DISPLAY}</a>{tiem.goiTuNgoai && <small>{tiem.goiTuNgoai}</small>}</dd></div>
              <div><dt>Zalo</dt><dd><a href={ZALO_URL} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a></dd></div>
              <div><dt>{muc.diaChi}</dt><dd><a href={MAP_URL} target="_blank" rel="noopener noreferrer">{dinhSo(tiem.diaChiDayDu)}</a><small>{dinhSo(chu.ganCho)}</small></dd></div>
              <div><dt>{muc.gio}</dt><dd>{tiem.gio}<small>{tiem.chuNhat}</small></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div><dt>Facebook</dt><dd><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">{dinhSo(tiem.facebook)}</a></dd></div>
              <div><dt>{muc.tenHoaDon}</dt><dd>{BUSINESS_NAME}</dd></div>
            </dl>
            <ContactActions />
            {tiem.noiTiengGi && <p className="visit-note">{tiem.noiTiengGi}</p>}
          </div>
          <iframe title={muc.banDo(tiem.diaChiDayDu)} src={mapEmbed(ma)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>
      <JsonLd data={graph(schema.businessSchema(), schema.breadcrumbSchema([{ label: chung.lienHe, to: '/lien-he' }]))} />
    </>
  );
};

export default ContactPage;
