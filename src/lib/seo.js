/*
 * Thẻ đầu trang và dữ liệu có cấu trúc.
 *
 * Mỗi trang gọi useSeo({...}) một lần, `path` là địa chỉ tiếng Việt của trang ở cả hai bản. Lúc kết xuất tĩnh
 * (scripts/ket-xuat.mjs) giá trị được gom lại và ghi thẳng vào <head> của tệp HTML; lúc khách chuyển trang
 * trong trình duyệt thì useEffect cập nhật. Các hàm schema nằm trong gói chữ: const { schema } = useGoi().
 */
import { useEffect } from 'react';
import { useGoi } from '../ngon-ngu/dung';
import {
  BRAND_NAME, BUSINESS_NAME, EMAIL, FACEBOOK_PAGE, GEO, MAP_URL, PHONE_E164, SITE_ORIGIN, STREET, ZALO_URL,
} from './contact';

const ANH_CHUNG = { vi: '/anh/chia-se.jpg', en: '/anh/chia-se-en.jpg' };

/* Ảnh hiện ra khi gửi đường dẫn qua Zalo, Facebook. Trang mở đầu bằng hình vẽ có bản chữ Anh thì ảnh chia sẻ cũng có bản riêng. */
export const anhChiaSe = ({ slug, image }) => `/anh/chia-se/${slug}${image.endsWith('-en.webp') ? '-en' : ''}.jpg`;

let collected = null;
const collect = (seo) => { collected = seo; };
export const resetSeo = () => collect(null);
export const getSeo = () => collected;

export const absolute = (path) => (/^https?:/.test(path) ? path : `${SITE_ORIGIN}${path}`);

const setAttr = (selector, attribute, value) => {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
};

export function useSeo({ title, description, path, image: anh, type = 'website', noindex = false }) {
  const { ma, duong } = useGoi();
  const duongTrang = duong(path);
  const image = anh || ANH_CHUNG[ma];
  if (typeof document === 'undefined') {
    collect({ title, description, path: duongTrang, image, type, noindex });
  }

  useEffect(() => {
    const url = absolute(duongTrang);
    const picture = absolute(image);
    document.title = title;
    setAttr('meta[name="description"]', 'content', description);
    setAttr('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:type"]', 'content', type);
    setAttr('meta[property="og:title"]', 'content', title);
    setAttr('meta[property="og:description"]', 'content', description);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[property="og:image"]', 'content', picture);
    setAttr('meta[name="twitter:title"]', 'content', title);
    setAttr('meta[name="twitter:description"]', 'content', description);
    setAttr('meta[name="twitter:image"]', 'content', picture);
  }, [description, duongTrang, image, noindex, title, type]);
}

/* ── Dữ liệu có cấu trúc (schema.org) ── */

const BUSINESS_ID = `${SITE_ORIGIN}/#tiem`;
const NGAY_THUONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) });

/* Bỏ ký hiệu [chữ](đường dẫn), **đậm** và `mã lệnh` khi đưa vào dữ liệu có cấu trúc. */
export function stripMarkup(text) {
  return String(text || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
}

/* Một bộ hàm cho mỗi thứ tiếng. Tiệm là một, nên hai bản dùng chung mã #tiem, chỉ khác lời mô tả. */
export function taoSchema({ ma, chu, duong }) {
  const tieng = ma === 'en' ? 'en' : 'vi-VN';
  const diaChi = (path) => absolute(duong(path));
  const AN_DUONG = chu.seo.phuong.map((name) => ({ '@type': 'AdministrativeArea', name }));
  const HAI_PHONG = { '@type': 'City', name: chu.seo.thanhPho };
  // 'tai-tiem': nhận tại tiệm nên không khai vùng phục vụ
  const areaOf = (area) => ({ 'an-duong': AN_DUONG, 'hai-phong': HAI_PHONG })[area];

  return {
    businessSchema: () => ({
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ID,
      name: BUSINESS_NAME,
      alternateName: [BRAND_NAME, chu.seo.tenKhac],
      description: chu.seo.moTaTiem,
      url: `${SITE_ORIGIN}/`,
      telephone: PHONE_E164,
      email: EMAIL,
      image: [absolute(ANH_CHUNG[ma])],
      logo: absolute('/anh/bieu-tuong-180.png'),
      currenciesAccepted: 'VND',
      address: {
        '@type': 'PostalAddress',
        streetAddress: STREET,
        addressLocality: chu.seo.phuongTiem,
        addressRegion: chu.seo.thanhPho,
        addressCountry: 'VN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
      hasMap: MAP_URL,
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: NGAY_THUONG, opens: '07:30', closes: '12:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: NGAY_THUONG, opens: '13:30', closes: '20:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '08:00', closes: '12:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '13:30', closes: '20:00' },
      ],
      areaServed: [...AN_DUONG, HAI_PHONG],
      sameAs: [FACEBOOK_PAGE, ZALO_URL],
    }),

    websiteSchema: () => ({
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#web`,
      url: `${SITE_ORIGIN}/`,
      name: BRAND_NAME,
      alternateName: 'suamayinanduong.com',
      inLanguage: ['vi-VN', 'en'],
      publisher: { '@id': BUSINESS_ID },
    }),

    breadcrumbSchema: (crumbs) => ({
      '@type': 'BreadcrumbList',
      itemListElement: [{ label: chu.chung.trangChu, to: '/' }, ...crumbs].map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        ...(crumb.to ? { item: diaChi(crumb.to) } : {}),
      })),
    }),

    faqSchema: (faqs) => ({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: stripMarkup(faq.answer) },
      })),
    }),

    serviceSchema: ({ name, description, path, image, area, offers }) => ({
      '@type': 'Service',
      '@id': `${diaChi(path)}#dich-vu`,
      name,
      serviceType: name,
      description,
      url: diaChi(path),
      ...(image ? { image: absolute(image) } : {}),
      areaServed: areaOf(area),
      provider: { '@id': BUSINESS_ID },
      ...(offers?.length ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name,
          itemListElement: offers.map((offer) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: offer } })),
        },
      } : {}),
    }),

    listSchema: ({ name, description, path, articles }) => ({
      '@type': 'CollectionPage',
      name,
      description,
      url: diaChi(path),
      inLanguage: tieng,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: diaChi(`/${a.slug}`) })),
      },
    }),

    articleSchema: (article) => ({
      '@type': 'BlogPosting',
      '@id': `${diaChi(`/${article.slug}`)}#bai`,
      headline: article.title,
      description: article.metaDescription,
      image: [article.image, ...(article.sections || []).map((s) => s.image?.src).filter(Boolean)].map(absolute),
      datePublished: `${article.date}T00:00:00+07:00`,
      dateModified: `${article.updated || article.date}T00:00:00+07:00`,
      inLanguage: tieng,
      ...(ma === 'en' ? { translationOfWork: { '@id': `${absolute(`/${article.slug}`)}#bai` } } : {}),
      mainEntityOfPage: diaChi(`/${article.slug}`),
      articleSection: article.category,
      author: { '@type': 'Person', name: BRAND_NAME, url: diaChi('/lien-he') },
      publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: BUSINESS_NAME, url: `${SITE_ORIGIN}/`, logo: absolute('/anh/bieu-tuong-180.png') },
    }),
  };
}
