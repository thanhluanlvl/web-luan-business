/* Bản tiếng Anh của src/data/linhVuc.js: cùng khóa, cùng địa chỉ (địa chỉ tiếng Việt), chỉ khác chữ. */
export const LINH_VUC = {
  'sua-may-in': {
    ten: 'Printer repair',
    trang: '/sua-may-in-an-duong',
    tenTrang: 'Printer repair in An Duong',
    thuVien: '/kien-thuc-may-in-an-duong',
    tenBai: 'Printer and computer problems',
    vung: 'an-duong',
  },
  'sua-photocopy': {
    ten: 'Photocopier repair',
    trang: '/sua-may-photocopy-an-duong',
    tenTrang: 'Photocopier repair in An Duong',
    thuVien: '/kien-thuc-may-photocopy-an-duong',
    tenBai: 'Photocopier problems and tips',
    vung: 'an-duong',
  },
  'in-bat': {
    ten: 'Banners and signs',
    trang: '/in-bat-hai-phong',
    tenTrang: 'Banner printing in Hai Phong',
    thuVien: '/kien-thuc-in-an-quang-cao-an-duong',
    tenBai: 'Ordering banners and signs',
    vung: 'hai-phong',
  },
  'tu-dong-hoa': {
    ten: 'Automation',
    trang: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    tenTrang: 'Business automation in Hai Phong',
    thuVien: '/kien-thuc-tu-dong-hoa-hai-phong',
    tenBai: 'Zalo, Excel and bookkeeping',
    vung: 'hai-phong',
  },
  'ho-so-nang-luc': {
    ten: 'Company profiles',
    trang: '/thiet-ke-ho-so-nang-luc',
    tenTrang: 'Company profile design in Hai Phong',
    thuVien: '/kien-thuc-ho-so-nang-luc-hai-phong',
    tenBai: 'How to make a company profile',
    vung: 'hai-phong',
  },
};

/* Chữ phải ngắn: menu một hàng từ bề rộng 1260 px. */
export const MENU_CHINH = [
  { to: '/sua-may-in-an-duong', label: 'Printer repair' },
  { to: '/sua-may-photocopy-an-duong', label: 'Copiers' },
  { to: '/in-bat-hai-phong', label: 'Banners' },
  { to: '/tu-dong-hoa-doanh-nghiep-hai-phong', label: 'Automation' },
];

export const DICH_VU_KHAC = [
  { to: '/dich-vu-sua-chua-thiet-bi-an-duong', label: 'On-site repair, An Duong' },
  { to: '/do-muc-may-in-an-duong', label: 'Toner refills' },
  { to: '/cho-thue-may-photocopy-an-duong', label: 'Photocopier rental' },
  { to: '/sua-may-tinh-an-duong', label: 'Computer and laptop repair' },
  { to: '/lap-camera-mang-wifi-an-duong', label: 'Cameras, networks, Wi-Fi' },
  { to: '/dich-vu-in-an-quang-cao-an-duong', label: 'Signs, decals, printing' },
  { to: '/thi-cong-bien-hieu-bien-quang-cao-an-duong', label: 'Sign making, installation' },
  { to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong', label: 'Envelopes, folders, wedding cards' },
  { to: '/thiet-ke-ho-so-nang-luc', label: 'Company profile design' },
  { to: '/do-the-thao-giai-bong-da', label: 'Football kits, trophies, medals' },
];
