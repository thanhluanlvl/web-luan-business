/* Nội dung trang chủ. Ảnh phướn: khổ dọc, chụp rõ ở nửa trên vì nửa dưới có chữ. */
export const PHUON = [
  {
    to: '/sua-may-in-an-duong',
    title: 'Sửa máy in',
    place: 'Tại An Dương',
    image: '/anh/phuon-sua-may-in.webp',
    alt: 'Bảng điều khiển máy in đang báo phải thay hộp mực, đèn đỏ sáng',
  },
  {
    to: '/sua-may-photocopy-an-duong',
    title: 'Sửa máy photocopy',
    place: 'Tại An Dương',
    image: '/anh/phuon-sua-photocopy.webp',
    position: '50% 0%',
    alt: 'Máy photocopy Ricoh màu trắng bốn khay giấy đứng trong văn phòng',
  },
  {
    to: '/in-bat-hai-phong',
    title: 'In bạt quảng cáo',
    place: 'Khắp Hải Phòng',
    image: '/anh/phuon-in-bat.webp',
    alt: 'Máy in khổ lớn của tiệm đang chạy tấm băng rôn đỏ chữ vàng',
  },
  {
    to: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    title: 'Tự động hóa',
    place: 'Khắp Hải Phòng',
    image: '/anh/phuon-tu-dong-hoa.webp',
    imagePhone: '/anh/phuon-tu-dong-hoa-dien-thoai.webp',
    position: '50% 0%',
    alt: 'Đoạn trò chuyện khách đặt băng rôn và việc máy vừa ghi lại, dựng minh họa',
  },
];

export const MANG = [
  {
    title: 'Sửa máy in tại An Dương',
    to: '/sua-may-in-an-duong',
    text: 'Máy kẹt giấy, in mờ, sọc đen, báo lỗi, máy tính không nhận. Nhận tại tiệm hoặc đến tận nhà, tận cơ quan trong bốn phường An Dương, An Hải, An Phong, Hồng An.',
    links: [
      { to: '/dich-vu-sua-chua-thiet-bi-an-duong', label: 'Sửa máy tính, máy in, máy photo tận nơi' },
      { to: '/do-muc-may-in-an-duong', label: 'Đổ mực in An Dương' },
      { to: '/sua-may-tinh-an-duong', label: 'Sửa máy tính, laptop' },
      { to: '/may-in-khong-nhan-lenh-in', label: 'Bấm in mà máy không in, xem chỗ nào trước' },
      { to: '/may-in-bi-mo-soc-lem-muc', label: 'Bản in mờ, sọc, lem: nhìn vết đoán chỗ hỏng' },
    ],
  },
  {
    title: 'Sửa máy photocopy tại An Dương',
    to: '/sua-may-photocopy-an-duong',
    text: 'Bản photo mờ, sọc đen, máy kẹt giấy, báo mã SC, scan không về máy tính. Thợ của tiệm xem máy, nói rõ phần nào mòn, phần nào còn dùng, rồi mới báo chi phí. Nhận trong bốn phường vùng An Dương.',
    links: [
      { to: '/cho-thue-may-photocopy-an-duong', label: 'Cho thuê máy photocopy' },
      { to: '/photo-can-cuoc-hai-mat-mot-to', label: 'Photo căn cước hai mặt vào một tờ' },
      { to: '/may-photocopy-bi-soc-den', label: 'Bản photo có sọc đen thì lau chỗ nào' },
      { to: '/may-photocopy-bao-ket-giay', label: 'Máy báo kẹt giấy mà không thấy giấy' },
      { to: '/lap-camera-mang-wifi-an-duong', label: 'Mạng, Wi-Fi, camera cho văn phòng' },
    ],
  },
  {
    title: 'In bạt quảng cáo tại Hải Phòng',
    to: '/in-bat-hai-phong',
    text: 'Băng rôn, phông sân khấu, backdrop, pano khung sắt, hộp bạt. Thiết kế, in, căng khung rồi lắp tại chỗ.',
    links: [
      { to: '/dich-vu-in-an-quang-cao-an-duong', label: 'Làm biển quảng cáo, decal, in ấn' },
      { to: '/thi-cong-bien-hieu-bien-quang-cao-an-duong', label: 'Thi công biển hiệu, biển quảng cáo An Dương' },
      { to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong', label: 'In phong bì, kẹp file, thiệp cưới, nhãn vở' },
      { to: '/thiet-ke-ho-so-nang-luc', label: 'Thiết kế hồ sơ năng lực' },
      { to: '/do-the-thao-giai-bong-da', label: 'In áo bóng đá, cúp, huy chương' },
      { to: '/dat-in-bat-tai-hai-phong-qua-zalo', label: 'In băng rôn tại Hải Phòng, đặt qua Zalo' },
      { to: '/bang-ron-treo-cong-kho-bao-nhieu', label: 'Băng rôn treo cổng nên làm khổ nào' },
    ],
  },
  {
    title: 'Tự động hóa công việc tại Hải Phòng',
    to: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    text: 'Doanh nghiệp một người: một người chủ cùng trợ lý AI lo phần văn phòng. Máy ghi đơn từ tin Zalo, nhắc việc, nhập phiếu mua hàng, dò tiền về. Cuối tháng máy chốt số máy photocopy, gom bảng công nợ, chủ xem rồi mới gửi.',
    links: [
      { to: '/chatbot-zalo-ai-cho-cua-hang', label: 'Chatbot Zalo AI cho cửa hàng' },
      { to: '/thong-bao-doanh-thu-ho-kinh-doanh-2026', label: 'Hộ kinh doanh thông báo doanh thu 2026' },
      { to: '/chuyen-so-thanh-chu-excel', label: 'Chuyển số thành chữ trong Excel' },
      { to: '/download', label: 'Phần mềm tiệm tự làm, tải miễn phí' },
      { to: '/mau-tin-nhan-nhac-no', label: 'Mẫu tin nhắn nhắc nợ lịch sự' },
    ],
  },
];

export const GUI_GI = [
  {
    title: 'Máy in, máy photocopy hỏng',
    items: ['Ảnh tem máy, thường dán mặt sau, cạnh hông hoặc dưới đáy', 'Ảnh tờ in bị lỗi, hoặc ảnh màn hình báo lỗi', 'Địa chỉ nhà hay cơ quan'],
  },
  {
    title: 'In bạt, làm biển',
    items: ['Nội dung chữ, gõ có dấu thành tin nhắn', 'Khổ ngang nhân cao, kèm ảnh chỗ định treo', 'Ngày cần dùng'],
  },
  {
    title: 'Tự động hóa',
    items: ['Một việc đang phải làm lặp lại mỗi ngày', 'Việc đó đang ghi ở đâu: Zalo, Excel hay sổ tay', 'Mỗi ngày khoảng bao nhiêu lần'],
  },
];
