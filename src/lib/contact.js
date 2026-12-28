/*
 * Thông tin tiệm: một chỗ duy nhất. Tên, địa chỉ, điện thoại phải giống hệt nhau
 * ở mọi trang (chân trang, trang liên hệ, dữ liệu có cấu trúc cho Google).
 */
export const SITE_ORIGIN = 'https://suamayinanduong.com';
export const BUSINESS_NAME = 'Hộ kinh doanh Nguyễn Thành Luân';
export const BRAND_NAME = 'Nguyễn Thành Luân';

export const PHONE_DISPLAY = '0966.228.133';
export const PHONE_TEL = 'tel:0966228133';
export const PHONE_E164 = '+84966228133';
export const ZALO_URL = 'https://zalo.me/0966228133';
export const FACEBOOK_URL = 'https://www.facebook.com/inananduong?locale=vi_VN';
export const FACEBOOK_PAGE = 'https://www.facebook.com/inananduong';
export const EMAIL = 'luanthanhhp@gmail.com';

export const STREET = '296 Đặng Cương';
export const ADDRESS = '296 Đặng Cương, An Dương, Hải Phòng';
export const GEO = { lat: 20.849703, lng: 106.605638 };
/* Bản đồ phải chỉ bằng tọa độ: đưa chữ "296 Đặng Cương" thì Google Maps mở ra một công ty khác cách tiệm hơn 300 m. */
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${GEO.lat},${GEO.lng}`;
export const mapEmbed = (ma) => `https://www.google.com/maps?q=${GEO.lat},${GEO.lng}&z=17&hl=${ma}&output=embed`;

/* Phần đổi theo tiếng. Đổi giờ mở cửa thì sửa cả hai bản, và openingHoursSpecification trong seo.js. */
export const TIEM = {
  vi: {
    tagline: 'Công nghệ & Quảng cáo',
    diaChiDayDu: '296 Đặng Cương, phường An Dương, thành phố Hải Phòng',
    gio: 'Sáng 7h30\u00a0đến\u00a012h, chiều tối 13h30\u00a0đến\u00a020h',
    chuNhat: 'Chủ nhật mở từ khoảng 8h nhưng thợ nghỉ, cần gấp xin gọi trước.',
    facebook: 'Mực in, máy tính, in bạt An Dương',
  },
  en: {
    tagline: 'Technology & Advertising',
    diaChiDayDu: '296 Đặng Cương, An Dương Ward, Hải Phòng',
    gio: 'Open 7:30\u00a0am to 12\u00a0noon and 1:30\u00a0pm to 8\u00a0pm',
    chuNhat: 'On Sundays we open at about 8\u00a0am but the technicians are off, so please call first if it is urgent.',
    facebook: 'facebook.com/inananduong',
    noiTiengGi: 'You can write to us in English. On the phone we speak Vietnamese.',
    goiTuNgoai: 'From outside Vietnam: +84 966 228 133',
  },
};
