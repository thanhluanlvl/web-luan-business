import { ArrowLeft, CalendarDays, Clock3, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import PrinterArticleCard from '../components/PrinterArticleCard';
import { printerArticles } from '../data/printerArticles';
import useSeoMeta from '../lib/useSeoMeta';
import { ADDRESS, EMAIL, FACEBOOK_URL, MAP_URL, PHONE_DISPLAY, PHONE_TEL, ZALO_URL } from '../lib/contact';
import './PrinterArticles.css';

const PUBLISHED_DATE = '2026-08-03';

const defaultContext = {
  articles: printerArticles,
  collectionPath: '/kien-thuc-may-in-an-duong',
  collectionLabel: 'Kiến thức máy in',
  localTitle: 'Cần kiểm tra máy in tận nơi?',
  localDescription: 'Gửi mã máy và ảnh trang in lỗi qua Zalo để được hướng dẫn bước đầu và chuẩn bị đúng vật tư trước khi đến.',
  relatedTitle: 'Bài viết xử lý máy in liên quan',
  pageClass: '',
};

const PrinterArticle = ({ article, context = defaultContext }) => {
  const publishedDate = article.date || PUBLISHED_DATE;
  const articleContext = { ...defaultContext, ...context };
  const pageUrl = `https://suamayinanduong.com/${article.slug}`;
  const imageUrl = `https://suamayinanduong.com${article.image}`;
  const relatedArticles = articleContext.articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  useSeoMeta({
    title: article.metaTitle,
    description: article.metaDescription,
    url: pageUrl,
    image: imageUrl,
  });

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        image: imageUrl,
        datePublished: publishedDate,
        dateModified: publishedDate,
        mainEntityOfPage: pageUrl,
        author: {
          '@type': 'Organization',
          name: 'Hộ kinh doanh Nguyễn Thành Luân',
          url: 'https://suamayinanduong.com/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Hộ kinh doanh Nguyễn Thành Luân',
          url: 'https://suamayinanduong.com/',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className={`printer-article-page ${articleContext.pageClass}`.trim()}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <header className="printer-article-hero">
        <div className="container printer-article-hero-grid">
          <div className="printer-article-heading">
            <div className="printer-article-kicker-row">
              <Link className="printer-back-link" to={articleContext.collectionPath}><ArrowLeft size={17} /> {articleContext.collectionLabel}</Link>
              <span className="printer-article-category">{article.category} · An Dương, Hải Phòng</span>
            </div>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
            <div className="printer-article-byline">
              <span><CalendarDays size={16} /> {publishedDate.split('-').reverse().join('/')}</span>
              <span><Clock3 size={16} /> {article.readingTime}</span>
              <span><MapPin size={16} /> 296 Đặng Cương</span>
            </div>
          </div>
          <figure className="printer-article-hero-image">
            <img src={article.image} alt={article.imageAlt} style={{ objectPosition: article.imagePosition || 'center' }} />
          </figure>
        </div>
      </header>

      <article className="printer-article-body container">
        <div className="printer-article-main">
          <div className="printer-article-intro">
            {article.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.note && <aside className="printer-safety-note"><ShieldAlert size={22} /><p>{section.note}</p></aside>}
            </section>
          ))}

          {article.gallery && (
            <section>
              <h2>{article.galleryTitle || 'Hình ảnh'}</h2>
              <div className="shop-post-gallery">
                {article.gallery.map((photo) => (
                  <figure key={photo.src}>
                    <a href={photo.src} target="_blank" rel="noopener noreferrer"><img src={photo.src} alt={photo.alt} loading="lazy" /></a>
                    <figcaption>{photo.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="printer-article-faq">
            <h2>Câu hỏi thường gặp</h2>
            {article.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>

          {article.date && (
            <section className="shop-post-contact">
              <h2>Liên hệ đặt làm</h2>
              <ul>
                <li>Gọi: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
                <li>Zalo: <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a></li>
                <li>Địa chỉ: <a href={MAP_URL} target="_blank" rel="noopener noreferrer">{ADDRESS} (Chợ Đặng Cương)</a></li>
                <li>Facebook: <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">facebook.com/inananduong</a></li>
                <li>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
              {article.serviceLink && <p><Link to={article.serviceLink.to}>{article.serviceLink.label}</Link></p>}
            </section>
          )}
        </div>

        <aside className="printer-local-card">
          <img src="/luan_storefront.png?v=296" alt="Nguyễn Thành Luân tại cửa hàng 296 Đặng Cương, An Dương" />
          <div>
            <span>PHỤC VỤ TẬN TỤY TẠI AN DƯƠNG</span>
            <h2>{articleContext.localTitle}</h2>
            <p>{articleContext.localDescription}</p>
            <a href="tel:0966228133"><Phone size={18} /> 0966.228.133</a>
            <a href="https://zalo.me/0966228133" target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
          </div>
        </aside>
      </article>

      <section className="printer-related-section">
        <div className="container">
          <div className="printer-section-heading">
            <span>ĐỌC THÊM</span>
            <h2>{articleContext.relatedTitle}</h2>
          </div>
          <div className="printer-article-grid printer-related-grid">
            {relatedArticles.map((item) => <PrinterArticleCard article={item} key={item.slug} />)}
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrinterArticle;
