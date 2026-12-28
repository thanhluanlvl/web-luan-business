import { DataTable, Figure, MauTin, Steps } from '../components/ArticleBody';
import ArticleList from '../components/ArticleList';
import Collection from '../components/Collection';
import ContactBand from '../components/ContactBand';
import Faq from '../components/Faq';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import PhotoWall from '../components/PhotoWall';
import RichText from '../components/RichText';
import { ADDRESS, MAP_URL } from '../lib/contact';
import { anhChiaSe, graph, useSeo } from '../lib/seo';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './ArticlePage.css';
import './ServicePage.css';

/*
 * Trang dịch vụ dùng chung một khung, nội dung và thứ tự khối do tệp dữ liệu quyết định (src/data/dichVu.js):
 *   viec : các việc nhận làm, dạng dòng        anh  : tường ảnh việc đã làm
 *   buoc : cách làm theo thứ tự, có thể kèm tin nhắn mẫu (mau: { dan, tin, nghia })
 *   bang : bảng tra (dấu hiệu, chất liệu…), có thể kèm hình bên trái
 *   chu  : đoạn giải thích, có thể kèm ảnh    vung : khu vực nhận, giờ mở cửa
 *   mau  : bộ sưu tập mẫu chia nhóm
 */
const Jobs = ({ block }) => (
  <ul className="jobs">
    {block.items.map((item) => (
      <li key={item.ten}>
        <h3>{item.to ? <Lien to={item.to}><RichText text={item.ten} /></Lien> : <RichText text={item.ten} />}</h3>
        <p><RichText text={item.moTa} /></p>
      </li>
    ))}
  </ul>
);

const Area = ({ block }) => {
  const { chu, tiem } = useGoi();
  return (
    <div className="area">
      <ul>
        {block.items.map((item) => <li key={item.ten}><strong>{dinhSo(item.ten)}</strong><span>{dinhSo(item.moTa)}</span></li>)}
      </ul>
      <p>
        {chu.trangDichVu.tiemO}<a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{dinhSo(ADDRESS)}</a>. {tiem.gio}. {tiem.chuNhat}
      </p>
    </div>
  );
};

const Table = ({ block }) => (block.image ? (
  <div className="bang-hinh">
    <Figure image={block.image} className="" sizes="(max-width: 1100px) 92vw, 540px" />
    <DataTable table={block.table} />
  </div>
) : <DataTable table={block.table} />);

const Text = ({ block }) => (
  <div className={`prose${block.image ? ' has-image' : ''}`}>
    <div>{block.paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}</div>
    {block.image && <Figure image={block.image} className="" sizes="(max-width: 860px) 92vw, 540px" />}
  </div>
);

const CHIA_BUOC = { 4: ' is-bon', 5: ' is-nam' };

const Buoc = ({ block }) => (
  <>
    <div className={`steps-row${CHIA_BUOC[block.steps.length] || ''}`}><Steps steps={block.steps} /></div>
    {block.mau && (
      <div className="tin-mau-kem">
        <p>{block.mau.dan}</p>
        <MauTin text={block.mau.tin} nghia={block.mau.nghia} />
      </div>
    )}
  </>
);

const RENDER = {
  viec: (block) => <Jobs block={block} />,
  anh: (block) => <PhotoWall photos={block.photos} />,
  buoc: (block) => <Buoc block={block} />,
  bang: (block) => <Table block={block} />,
  chu: (block) => <Text block={block} />,
  vung: (block) => <Area block={block} />,
  mau: (block) => <Collection groups={block.groups} />,
};

const ServicePage = ({ page }) => {
  const { chu, LINH_VUC, MUC_LUC, timBai, schema } = useGoi();
  const field = LINH_VUC[page.linhVuc];
  const path = `/${page.slug}`;
  // Trang sửa máy ở An Dương nằm dưới trang chung của mảng đó, các trang khác nằm dưới danh sách dịch vụ
  const cha = page.vung === 'an-duong' && !page.chung
    ? { label: chu.trangDichVu.chaAnDuong, to: '/dich-vu-sua-chua-thiet-bi-an-duong' }
    : { label: chu.chung.dichVu, to: '/dich-vu' };
  const crumbs = [cha, { label: page.crumb, to: path }];
  const chosen = (page.baiViet || []).map(timBai).filter(Boolean);
  const articles = [...chosen, ...MUC_LUC.filter((a) => a.linhVuc === page.linhVuc && !chosen.includes(a))].slice(0, page.soBai || 6);
  // Chỉ khối ghi laDichVu mới là danh mục dịch vụ; khối triệu chứng, khối hỏi đáp thì không khai với Google
  const offers = page.blocks.filter((b) => b.laDichVu).flatMap((b) => b.items.map((item) => item.ten));

  useSeo({ title: page.metaTitle, description: page.metaDescription, path, image: anhChiaSe(page) });

  return (
    <>
      <PageHead
        title={page.title}
        lead={page.lead}
        crumbs={crumbs.map((c, i) => (i === crumbs.length - 1 ? { label: c.label } : c))}
        image={page.image}
        imageAlt={page.imageAlt}
        imagePosition={page.imagePosition}
        imageRatio={page.imageRatio}
      />

      {page.blocks.map((block, index) => (
        // Phần hỏi đáp ở dưới luôn có nền kem, nên đếm ngược từ đó lên để hai nền không bao giờ dính nhau
        <section key={block.title} className={`section block block-${block.kind}${(page.blocks.length - index) % 2 === 0 ? ' section-tint' : ''}`}>
          <div className="container">
            <div className="block-head">
              <h2>{dinhSo(block.title)}</h2>
              {block.intro && <p><RichText text={block.intro} /></p>}
            </div>
            {RENDER[block.kind](block)}
            {block.ghiChu && <p className="block-foot"><RichText text={block.ghiChu} /></p>}
          </div>
        </section>
      ))}

      <section className="section section-tint">
        <div className="container split">
          <div>
            <h2>{chu.chung.hoiHayGap}</h2>
            <Faq faqs={page.faqs} />
          </div>
          {articles.length > 0 && (
            <div>
              <h2>{chu.trangDichVu.nenDoc}</h2>
              <ArticleList articles={articles} kieu="gon" />
              {field.thuVien !== '/kien-thuc' && (
                <p className="block-more"><Lien className="text-link" to={field.thuVien}>{chu.chung.xemMoiBai}{field.tenBai}</Lien></p>
              )}
            </div>
          )}
        </div>
      </section>

      <ContactBand {...page.band} />
      <JsonLd data={graph(
        schema.businessSchema(),
        schema.serviceSchema({ name: page.tenDichVu, description: page.metaDescription, path, image: page.image, area: page.vung, offers }),
        schema.breadcrumbSchema(crumbs),
        schema.faqSchema(page.faqs),
      )} />
    </>
  );
};

export default ServicePage;
