import { useLocation } from 'react-router-dom';
import { useGoi } from '../ngon-ngu/dung';

/* Nút đổi Việt/Anh: sang đúng trang đang xem ở bản kia. Tải lại cả trang vì mỗi thứ tiếng dùng một gói chữ riêng. */
const DoiTieng = ({ dai = false, className }) => {
  const { ma, chu: { doiTieng }, sangTiengKia } = useGoi();
  const { pathname } = useLocation();
  const kia = ma === 'en' ? 'vi' : 'en';
  return (
    <a className={className} href={sangTiengKia(pathname)} hrefLang={kia} lang={kia} title={doiTieng.docTo} aria-label={dai ? undefined : `${doiTieng.ngan}, ${doiTieng.dai}`}>
      {dai ? doiTieng.dai : doiTieng.ngan}
    </a>
  );
};

export default DoiTieng;
