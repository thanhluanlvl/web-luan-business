import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ArticleList from '../components/ArticleList';
import BannerRack from '../components/BannerRack';
import ContactActions from '../components/ContactActions';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PhotoWall from '../components/PhotoWall';
import RichText from '../components/RichText';
import { ADDRESS, EMAIL, MAP_URL, mapEmbed, PHONE_DISPLAY, PHONE_TEL } from '../lib/contact';
import { graph, useSeo } from '../lib/seo';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './Home.css';

// Liên kết cũ kiểu "/#downloads" từng gửi cho khách: chuyển tới đúng trang mới.
const OLD_ANCHORS = {
  '#downloads': '/download',
  '#contact': '/lien-he',
  '#services': '/dich-vu',
  '#service-paths': '/dich-vu',
  '#projects': '/dich-vu',
  '#printer-knowledge': '/kien-thuc',
  '#advertising-knowledge': '/kien-thuc',
};

// Năm bài đầu mục lục, mỗi lĩnh vực nhiều nhất hai bài, để trang chủ không lệch hẳn về một mảng
const baiTrangChu = (MUC_LUC) => {
  const dem = {};
  return MUC_LUC.filter((bai) => {
    dem[bai.linhVuc] = (dem[bai.linhVuc] || 0) + 1;
    return dem[bai.linhVuc] <= 2;
  }).slice(0, 5);
};

const Home = () => {
  const { ma, chu: { muc, trangChu: chu }, tiem, schema, ANH_VIEC, GUI_GI, MANG, MUC_LUC, PHUON } = useGoi();
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (ma === 'vi' && OLD_ANCHORS[hash]) navigate(OLD_ANCHORS[hash], { replace: true });
  }, [hash, ma, navigate]);

  useSeo({ title: chu.metaTitle, description: chu.metaDescription, path: '/' });

  return (
    <>
      <section className="home-hero on-dark">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <h1>{chu.h1}</h1>
            <p>{dinhSo(chu.dan)}</p>
            <ContactActions dark />
            {tiem.noiTiengGi && <p className="home-hero-note">{tiem.noiTiengGi}</p>}
          </div>
          <BannerRack items={PHUON} />
        </div>
      </section>

      <section className="section">
        <div className="container fields">
          {MANG.map((field) => (
            <div key={field.to}>
              <h2><Lien to={field.to}><RichText text={field.title} /></Lien></h2>
              <p><RichText text={field.text} /></p>
              <ul>
                {field.links.map((link) => <li key={link.to}><Lien to={link.to}><RichText text={link.label} /></Lien></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {ANH_VIEC.length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <h2 className="home-title">{chu.viecVuaLam}</h2>
            <PhotoWall photos={ANH_VIEC} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="home-title">{chu.guiGi}</h2>
          <div className="send-list">
            {GUI_GI.map((group) => (
              <div key={group.title}>
                <h3><RichText text={group.title} /></h3>
                <ul className="bullets">{group.items.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2 className="home-title">{chu.baiMoi}</h2>
          <ArticleList articles={baiTrangChu(MUC_LUC)} />
          <p className="block-more"><Lien className="text-link" to="/kien-thuc">{chu.xemTatCa(MUC_LUC.length)}</Lien></p>
        </div>
      </section>

      <section className="home-visit on-dark" aria-label={chu.diaChiTiem}>
        <div className="home-visit-copy">
          <h2>{dinhSo(chu.gheTiem)}</h2>
          <dl>
            <div><dt>{muc.diaChi}</dt><dd><a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{dinhSo(ADDRESS)}</a></dd></div>
            <div><dt>{muc.gio}</dt><dd>{tiem.gio}. {tiem.chuNhat}</dd></div>
            <div><dt>{muc.dienThoaiZalo}</dt><dd><a className="text-link" href={PHONE_TEL}>{PHONE_DISPLAY}</a></dd></div>
            <div><dt>Email</dt><dd><a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          </dl>
        </div>
        <iframe title={muc.banDo(ADDRESS)} src={mapEmbed(ma)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>

      <JsonLd data={graph(schema.businessSchema(), schema.websiteSchema())} />
    </>
  );
};

export default Home;
