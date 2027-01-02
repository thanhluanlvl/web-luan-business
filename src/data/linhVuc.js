/*
 * Năm lĩnh vực của tiệm. Dùng cho thanh menu, trang chủ, thư viện bài viết và liên kết trong bài.
 *   trang   : trang dịch vụ chính của lĩnh vực
 *   thuVien : trang gom bài viết của lĩnh vực
 *   tenBai  : tên gọi của trang gom bài, khác tên dịch vụ để Google không nhầm hai trang
 *   vung    : 'an-duong' (chỉ nhận khu An Dương) hoặc 'hai-phong' (nhận khắp Hải Phòng)
 */
export const LINH_VUC = {
  'sua-may-in': {
    ten: 'Sửa máy in',
    trang: '/sua-may-in-an-duong',
    tenTrang: 'Sửa máy in tại An Dương',
    thuVien: '/kien-thuc-may-in-an-duong',
    tenBai: 'Lỗi máy in, máy tính',
    vung: 'an-duong',
  },
  'sua-photocopy': {
    ten: 'Sửa máy photocopy',
    trang: '/sua-may-photocopy-an-duong',
    tenTrang: 'Sửa máy photocopy tại An Dương',
    thuVien: '/kien-thuc-may-photocopy-an-duong',
    tenBai: 'Lỗi và mẹo máy photocopy',
    vung: 'an-duong',
  },
  'in-bat': {
    ten: 'In bạt, làm biển',
    trang: '/in-bat-hai-phong',
    tenTrang: 'In bạt quảng cáo tại Hải Phòng',
    thuVien: '/kien-thuc-in-an-quang-cao-an-duong',
    tenBai: 'Kinh nghiệm in bạt, làm biển',
    vung: 'hai-phong',
  },
  'tu-dong-hoa': {
    ten: 'Tự động hóa',
    trang: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    tenTrang: 'Tự động hóa công việc tại Hải Phòng',
    thuVien: '/kien-thuc-tu-dong-hoa-hai-phong',
    tenBai: 'Zalo, Excel, sổ sách',
    vung: 'hai-phong',
  },
  'ho-so-nang-luc': {
    ten: 'Hồ sơ năng lực',
    trang: '/thiet-ke-ho-so-nang-luc',
    tenTrang: 'Thiết kế hồ sơ năng lực tại Hải Phòng',
    thuVien: '/kien-thuc-ho-so-nang-luc-hai-phong',
    tenBai: 'Cách làm hồ sơ năng lực',
    vung: 'hai-phong',
  },
};

/* Bốn lĩnh vực chính nằm ngay trên thanh menu. Chữ phải ngắn: menu một hàng từ bề rộng 1260 px. */
export const MENU_CHINH = [
  { to: '/sua-may-in-an-duong', label: 'Sửa máy in' },
  { to: '/sua-may-photocopy-an-duong', label: 'Sửa photocopy' },
  { to: '/in-bat-hai-phong', label: 'In bạt' },
  { to: '/tu-dong-hoa-doanh-nghiep-hai-phong', label: 'Tự động hóa' },
];

export const DICH_VU_KHAC = [
  { to: '/dich-vu-sua-chua-thiet-bi-an-duong', label: 'Sửa máy tận nơi, An Dương' },
  { to: '/do-muc-may-in-an-duong', label: 'Đổ mực in An Dương' },
  { to: '/cho-thue-may-photocopy-an-duong', label: 'Cho thuê máy photocopy' },
  { to: '/sua-may-tinh-an-duong', label: 'Sửa máy tính, laptop' },
  { to: '/lap-camera-mang-wifi-an-duong', label: 'Camera, mạng, Wi-Fi' },
  { to: '/dich-vu-in-an-quang-cao-an-duong', label: 'Làm biển, decal, in ấn' },
  { to: '/thi-cong-bien-hieu-bien-quang-cao-an-duong', label: 'Thi công biển hiệu' },
  { to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong', label: 'In phong bì, kẹp file, thiệp cưới' },
  { to: '/thiet-ke-ho-so-nang-luc', label: 'Thiết kế hồ sơ năng lực' },
  { to: '/do-the-thao-giai-bong-da', label: 'Áo bóng đá, cúp, huy chương' },
];
