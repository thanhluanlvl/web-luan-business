import Lien from '../components/Lien';
import PageHead from '../components/PageHead';
import { useSeo } from '../lib/seo';
import { useGoi } from '../ngon-ngu/dung';

/* Máy chủ chỉ có một trang 404 cho mọi địa chỉ lạ, bản tiếng Việt, nên thêm một dòng cho người đọc tiếng Anh. */
const NotFound = () => {
  const { ma, chu: { chung, chanTrang, khongThay: chu }, MENU_CHINH } = useGoi();
  useSeo({ title: chu.metaTitle, description: chu.metaDescription, path: '/404', noindex: true });

  return (
    <PageHead title={chu.h1} lead={chu.dan}>
      <ul className="lost-links">
        {[...MENU_CHINH, { to: '/dich-vu', label: chanTrang.tatCaDichVu }, { to: '/kien-thuc', label: chung.baiViet }].map((item) => (
          <li key={item.to}><Lien className="text-link" to={item.to}>{item.label}</Lien></li>
        ))}
      </ul>
      {ma === 'vi' && <p className="lost-en" lang="en">This page does not exist. <a className="text-link" href="/en">Go to our English home page</a>.</p>}
    </PageHead>
  );
};

export default NotFound;
