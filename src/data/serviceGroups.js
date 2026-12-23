/* Tám nhóm việc chính — dùng cho ô tổ ong trang chủ, trang Dịch vụ và menu thả xuống. */
export const SERVICE_GROUPS = [
  {
    to: '/sua-may-in-an-duong',
    label: 'Sửa máy in',
    cta: 'Xem dịch vụ',
    image: '/ai_service_printer_repair.jpg',
    alt: 'Kỹ thuật viên tháo hộp mực khỏi máy in laser trên bàn sửa chữa',
    note: 'Kẹt giấy, in mờ, báo lỗi, không nhận lệnh in',
  },
  {
    to: '/dich-vu-sua-chua-thiet-bi-an-duong',
    label: 'Sửa máy tính',
    cta: 'Xem dịch vụ',
    image: '/ai_service_computer_repair.jpg',
    alt: 'Tay kỹ thuật viên mở nắp lưng laptop để thay linh kiện',
    note: 'Máy chậm, lỗi Windows, nâng cấp, mạng, camera',
  },
  {
    to: '/do-muc-may-in-an-duong',
    label: 'Đổ mực tận nơi',
    cta: 'Xem dịch vụ',
    image: '/ai_service_toner_refill.jpg',
    alt: 'Đổ mực vào hộp mực máy in laser bằng phễu',
    note: 'Đổ mực, thay trống, thay gạt tại cơ quan',
  },
  {
    to: '/cho-thue-may-photocopy-an-duong',
    label: 'Thuê photocopy',
    cta: 'Xem phương án',
    image: '/ai_service_photocopier.jpg',
    alt: 'Máy photocopy văn phòng đặt cạnh các ram giấy',
    note: 'Trọn gói mực, bảo trì, tính theo counter',
  },
  {
    to: '/dich-vu-in-an-quang-cao-an-duong',
    label: 'In bạt & biển hiệu',
    cta: 'Xem dịch vụ',
    image: '/article_banner_printing.png',
    alt: 'Máy in khổ lớn đang in bạt quảng cáo',
    note: 'In bạt, decal, phông, biển hiệu, pano',
  },
  {
    to: '/do-the-thao-giai-bong-da',
    label: 'Đồ thể thao & giải bóng đá',
    cta: 'Xem mẫu',
    image: '/the-thao/trao-giai-04.webp',
    alt: 'Cúp, huy chương, bóng và cờ lưu niệm cho giải bóng đá',
    note: 'Cúp, huy chương, áo đấu, trọn gói giải',
  },
  {
    to: '/thiet-ke-ho-so-nang-luc',
    label: 'Thiết kế hồ sơ năng lực',
    cta: 'Xem dịch vụ',
    image: '/ho-so-nang-luc/ho-so-nang-luc-2-nho.webp',
    alt: 'Các trang hồ sơ năng lực: bìa, biểu đồ số liệu, sơ đồ tổ chức, ảnh nhà xưởng',
    note: 'HSNL Hải Phòng: profile, hồ sơ dự thầu, brochure',
  },
  {
    to: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    label: 'Tự động hóa doanh nghiệp',
    cta: 'Xem giải pháp',
    image: '/tu-dong-hoa/tdh_nhan_tin_khach.webp',
    alt: 'Trợ lý AI nhận tin khách và tạo việc cho doanh nghiệp tại Hải Phòng',
    note: 'Trợ lý AI nhận tin, nhắc việc, đối chiếu tiền, báo cáo',
  },
];

/* Bốn bước làm việc — trang chủ và trang Dịch vụ. */
export const WORK_STEPS = [
  { title: 'Gửi ảnh, mô tả', text: 'Gọi hoặc nhắn Zalo ảnh thiết bị lỗi, mã máy, kích thước biển cần làm.' },
  { title: 'Báo phương án', text: 'Kiểm tra đúng lỗi, báo cách làm và chi phí dự kiến trước khi bắt tay.' },
  { title: 'Làm & bàn giao', text: 'Sửa tại tiệm hoặc tận nơi; hàng in làm đúng hẹn, giao tận cơ quan.' },
  { title: 'Theo dõi sau', text: 'Có hóa đơn khi cần, hỗ trợ từ xa và bảo hành theo từng hạng mục.' },
];
