import { Link, NavLink } from 'react-router-dom';
import { useGoi } from '../ngon-ngu/dung';
import { laTiengAnh } from '../ngon-ngu/goi';

/*
 * Dùng thay cho Link của react-router ở mọi chỗ. `to` luôn là địa chỉ tiếng Việt của trang, gói chữ đổi sang
 * địa chỉ của bản đang xem. Trang chưa có bản tiếng Anh thì từ bản tiếng Anh dẫn thẳng sang trang tiếng Việt bằng
 * liên kết thường, vì mỗi thứ tiếng dùng một gói chữ riêng, phải tải lại cả trang. nav: mục trên thanh menu.
 */
const Lien = ({ to, nav = false, ...rest }) => {
  const { ma, duong } = useGoi();
  const dich = duong(to);
  if (ma === 'en' && !laTiengAnh(dich)) return <a href={dich} hrefLang="vi" {...rest} />;
  const The = nav ? NavLink : Link;
  return <The to={dich} {...rest} />;
};

export default Lien;
