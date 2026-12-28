import { use } from 'react';
import { useLocation } from 'react-router-dom';
import ArticleBody, { Figure } from '../components/ArticleBody';
import ArticleList from '../components/ArticleList';
import ContactActions from '../components/ContactActions';
import ContactBand from '../components/ContactBand';
import Faq from '../components/Faq';
import JsonLd from '../components/JsonLd';
import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import PhotoWall from '../components/PhotoWall';
import RichText from '../components/RichText';
import NotFound from './NotFound';
import { anhChiaSe, graph, useSeo } from '../lib/seo';
import { maMuc } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './ArticlePage.css';

const Toc = ({ sections }) => (
  <ol>
    {sections.map((section) => <li key={section.heading}><a href={`#${maMuc(section.heading)}`}><RichText text={section.heading} /></a></li>)}
  </ol>
);

const Article = ({ article, linhVuc }) => {
  const { chu: { chung, trangBai: chu }, LINH_VUC, baiLienQuan, ngay, schema } = useGoi();
  const field = LINH_VUC[linhVuc];
  const crumbs = [
    { label: chung.baiViet, to: '/kien-thuc' },
    ...(field.thuVien === '/kien-thuc' ? [] : [{ label: field.tenBai, to: field.thuVien }]),
  ];
  const related = baiLienQuan({ ...article, linhVuc });
  const service = article.serviceLink || { to: field.trang, label: field.tenTrang };

  useSeo({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/${article.slug}`,
    image: anhChiaSe(article),
    type: 'article',
  });

  return (
    <>
      <PageHead title={article.title} lead={article.excerpt} crumbs={crumbs} actions={false} compact>
        <p className="post-meta">
          <span>{chu.tacGia}</span>
          <span>{article.updated && article.updated !== article.date ? chu.capNhat : chu.dang} <time dateTime={article.updated || article.date}>{ngay(article.updated || article.date)}</time></span>
          <span>{article.readingTime}</span>
        </p>
      </PageHead>

      <div className="container post">
        <article className="post-main">
          <Figure
            className="post-cover"
            image={{ src: article.image, alt: article.imageAlt, position: article.imagePosition, caption: article.imageCaption }}
            sizes="(max-width: 1000px) and (min-resolution: 2.5dppx) 62vw, (max-width: 1000px) 92vw, 760px"
            priority
          />

          {article.intro.map((paragraph) => <p key={paragraph} className="post-intro"><RichText text={paragraph} /></p>)}

          {article.tomTat && (
            <aside className="post-brief" aria-label={chu.tomTat}>
              <h2>{chu.traLoiNhanh}</h2>
              <ul>{article.tomTat.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>
            </aside>
          )}

          <details className="toc toc-inline">
            <summary>{chu.trongBai}</summary>
            <Toc sections={article.sections} />
          </details>

          <ArticleBody sections={article.sections} />

          {article.gallery && (
            <section>
              <h2>{article.galleryTitle || chu.anhThucTe}</h2>
              <PhotoWall photos={article.gallery} />
            </section>
          )}

          <section>
            <h2>{chung.hoiHayGap}</h2>
            <Faq faqs={article.faqs} />
          </section>

          {article.nguon && (
            <section className="post-sources">
              <h2>{chu.nguon}</h2>
              <ul>
                {article.nguon.map((source) => (
                  <li key={source.ten}>
                    {source.url
                      ? <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer nofollow"><RichText text={source.ten} /></a>
                      : <RichText text={source.ten} />}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className="post-side">
          <nav className="toc" aria-label={chu.mucLuc}>
            <p>{chu.trongBai}</p>
            <Toc sections={article.sections} />
          </nav>
          <div className="post-service">
            <p>{chu.canGiup}</p>
            <Lien className="text-link" to={service.to}><RichText text={service.label} /></Lien>
            <ContactActions />
          </div>
        </aside>
      </div>

      <section className="section section-tint">
        <div className="container">
          <h2 className="block-title">{chu.lienQuan}</h2>
          <ArticleList articles={related} />
          <p className="block-more"><Lien className="text-link" to={field.thuVien}>{chung.xemMoiBai}{field.tenBai}</Lien></p>
        </div>
      </section>

      <ContactBand />
      <JsonLd data={graph(
        schema.articleSchema(article),
        schema.breadcrumbSchema([...crumbs, { label: article.title, to: `/${article.slug}` }]),
        schema.faqSchema(article.faqs),
      )} />
    </>
  );
};

const OpenArticle = ({ slug, linhVuc }) => <Article article={use(useGoi().taiBai(slug))} linhVuc={linhVuc} />;

const ArticlePage = () => {
  const { goc, timBai } = useGoi();
  const slug = goc(useLocation().pathname).slice(1); // tên bài theo bản tiếng Việt, ở bản nào cũng vậy
  const entry = timBai(slug);
  return entry ? <OpenArticle key={slug} slug={slug} linhVuc={entry.linhVuc} /> : <NotFound />;
};

export default ArticlePage;
