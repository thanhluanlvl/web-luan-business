import { VUNG_AN_DUONG } from './chung.js';

/*
 * Sửa máy tính, laptop tại An Dương. Điểm riêng của trang: nói thẳng việc nào làm từ xa, việc nào phải tới,
 * và giữ dữ liệu trước khi sửa. Không ghi giá, không nhận cứu dữ liệu ổ hỏng nặng.
 */
export default {
  slug: 'sua-may-tinh-an-duong',
  updated: '2026-12-27',
  crumb: 'Sửa máy tính, laptop',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'Sửa máy tính, laptop tại An Dương, Hải Phòng',
  tomTat: 'Máy chậm, không lên nguồn, màn hình xanh, cài Windows, thay SSD. Chép giữ dữ liệu trước khi sửa.',
  metaTitle: 'Sửa máy tính, laptop tại An Dương, Hải Phòng',
  metaDescription: 'Sửa máy tính bàn, laptop tại An Dương, Hải Phòng: máy chậm, không lên nguồn, màn hình xanh, cài Windows, thay SSD, giữ dữ liệu. Gửi ảnh qua Zalo 0966.228.133.',
  title: 'Sửa máy tính, laptop tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm sửa máy tính, laptop trong bốn phường An Dương, An Hải, An Phong, Hồng An. Máy chậm, bấm nguồn không lên, màn hình xanh, cần cài lại Windows hay thay ổ SSD: gửi ảnh màn hình qua Zalo, thợ trả lời làm từ xa được hay phải tới tận nơi.',
  image: '/anh/man-hinh-xanh-may-tinh.webp',
  imageAlt: 'Máy tính bàn hiện màn hình xanh, báo máy gặp lỗi và phải khởi động lại',
  imagePosition: '45% 40%',
  baiViet: ['cai-lai-win-co-mat-du-lieu-khong', 'may-in-khong-nhan-lenh-in', 'loi-may-in-chia-se-windows-11'],
  soBai: 5,
  blocks: [
    {
      kind: 'viec',
      title: 'Máy đang bị gì',
      items: [
        { ten: 'Chạy chậm, mở gì cũng lâu', moTa: 'Bấm Ctrl + Shift + Esc, xem dòng Disk có đứng gần 100% không. Máy còn dùng ổ HDD (ổ đĩa quay đời cũ) thì đổi sang SSD (ổ không có đĩa quay, đọc nhanh hơn nhiều) là thấy khác rõ nhất.' },
        { ten: 'Bấm nguồn không lên', moTa: 'Rút điện, thử ổ cắm khác, tháo hết USB rồi bấm lại. Vẫn im thì để thợ đo bộ nguồn, đừng bấm mãi.' },
        { ten: 'Báo không thấy ổ khởi động', moTa: 'Dòng chữ "Reboot and Select proper Boot device" nghĩa là máy không thấy Windows. Có khi chỉ do quên USB trong máy, có khi ổ cứng sắp hỏng.' },
        { ten: 'Màn hình xanh, tự khởi động lại', moTa: 'Chụp mã lỗi trên màn hình. Vừa cắm thêm thiết bị hay vừa cập nhật Windows thì kể luôn.' },
        { ten: 'Lỗi Word, Zalo, máy in, chữ ký số', moTa: 'Phần nhiều xử lý từ xa được. Anh chị ngồi tại bàn, nhìn thợ làm trên máy mình.' },
        { ten: 'Hiện quảng cáo lạ, tệp tự đổi tên', moTa: 'Dấu hiệu dính mã độc. Rút dây mạng, laptop thì tắt cả Wi-Fi, đừng cắm USB của máy này sang máy khác, rồi gọi thợ.' },
      ],
    },
    {
      kind: 'bang',
      title: 'Việc nào làm từ xa, việc nào phải tới',
      table: {
        head: ['Việc', 'Cách làm', 'Vì sao'],
        rows: [
          ['Cài máy in, gỡ lệnh in kẹt, lỗi phần mềm', 'Từ xa', 'Máy còn lên và còn mạng là làm được'],
          ['Cài lại Windows', 'Tại chỗ, có máy làm từ xa được', 'Tùy đời máy và đường mạng, xem máy rồi mới trả lời'],
          ['Thay SSD, RAM, bộ nguồn, vệ sinh quạt', 'Thợ tới hoặc mang ra tiệm', 'Phải mở máy'],
          ['Không lên nguồn, không lên hình', 'Mang ra tiệm hoặc thợ tới', 'Phải đo, phải thử đổi linh kiện'],
          ['Cả phòng mất mạng, Wi-Fi chập chờn', 'Thợ tới', 'Phải xem dây và bộ chia. Đọc trang [mạng, Wi-Fi, camera](/lap-camera-mang-wifi-an-duong)'],
        ],
      },
    },
    {
      kind: 'buoc',
      title: 'Giữ dữ liệu trước, sửa sau',
      steps: [
        { title: 'Hỏi cần giữ gì', text: 'Desktop, Documents, Downloads, tệp trong Zalo máy tính, mật khẩu trong trình duyệt, phần mềm kế toán, chữ ký số.' },
        { title: 'Chép ra rồi soát hai lần', text: 'So số tệp và dung lượng hai bên, mở thử vài tệp. Khớp rồi mới động vào ổ cũ.' },
        { title: 'Cài máy, đưa dữ liệu về', text: 'Cài Windows, máy in, bộ gõ, phần mềm hay dùng, rồi chép dữ liệu về chỗ cũ.' },
        { title: 'Chưa xóa ổ cũ', text: 'Thay ổ thì giữ ổ cũ nguyên vẹn. Anh chị dùng ổ mới ít lâu, thấy đủ hết rồi hãy tính.' },
      ],
    },
    {
      kind: 'chu',
      title: 'Ổ cứng kêu lạch cạch thì tắt máy ngay',
      paragraphs: [
        'Ổ lúc nhận lúc không, chép tệp tới giữa chừng thì đứng, máy kêu lạch cạch: tắt máy, đừng cố chép tiếp. Ổ đang hỏng càng chạy càng khó lấy lại dữ liệu. Ổ hỏng phần cơ bên trong thì tiệm không nhận cứu dữ liệu, xem xong tiệm nói thẳng để anh chị khỏi chờ.',
        'Tệp quan trọng nên có ít nhất hai bản ở hai nơi khác nhau, ví dụ một bản trong máy, một bản ở ổ cắm ngoài hoặc trên Drive.',
      ],
      image: { src: '/anh/mo-nap-day-laptop-xem-o-cung.webp', alt: 'Laptop tháo nắp đáy, thấy ổ SSD, bo mạch và quạt tản nhiệt', caption: 'Mở nắp đáy laptop: ổ SSD nằm riêng một góc, tháo ra chép dữ liệu được.', position: '50% 20%' },
    },
    {
      kind: 'chu',
      title: 'Màn hình báo 0xc000000f, đừng vội cài lại Windows',
      paragraphs: [
        'Dòng "A required device isn\'t connected or can\'t be accessed" nghĩa là máy không đọc được ổ chứa Windows, hoặc phần khởi động trên ổ bị hỏng. Dữ liệu chưa chắc đã mất.',
        'Rút hết USB, thẻ nhớ, ổ cắm ngoài rồi bật lại một lần. Vẫn báo vậy thì tắt máy, đừng làm theo hướng dẫn cài lại trên mạng khi chưa chép dữ liệu ra.',
        'Thợ xem máy còn nhận ổ không. Còn nhận thì có khi chỉ phải sửa phần khởi động. Không nhận thì xem tới dây cáp và chính cái ổ.',
      ],
      image: { src: '/anh/may-tinh-bao-loi-0xc000000f.webp', alt: 'Màn hình xanh Recovery ghi Your PC/Device needs to be repaired, mã lỗi 0xc000000f', caption: 'Chụp đủ cả mã lỗi như thế này rồi gửi thợ.', position: '50% 0%' },
    },
    {
      kind: 'bang',
      title: 'Nâng cấp hay thay máy',
      table: {
        head: ['Dấu hiệu', 'Nên làm'],
        rows: [
          ['Còn dùng ổ HDD, bật máy phải chờ rất lâu', 'Thay SSD, cài lại Windows cho sạch'],
          ['Mở nhiều tab, nhiều tệp Excel là đơ', 'Xem dòng Memory trong Task Manager. Gần đầy thì thêm RAM'],
          ['Chạy một lúc là nóng, quạt kêu to', 'Vệ sinh quạt, thay keo tản nhiệt'],
          ['Không nâng được lên Windows 11', 'Microsoft đã ngừng hỗ trợ Windows 10 từ 14/10/2025. Máy làm kế toán, ngân hàng thì nên tính đổi'],
          ['Laptop đời cũ hỏng bo mạch hoặc màn hình', 'Hỏi giá linh kiện trước, nhiều khi đổi máy lợi hơn'],
        ],
      },
    },
    { kind: 'vung', title: 'Tiệm tới những đâu', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Có sửa máy tính tại nhà không?', answer: 'Có, trong bốn phường An Dương, An Hải, An Phong, Hồng An. Nhiều lỗi phần mềm xử lý từ xa được, anh chị khỏi phải chờ thợ tới.' },
    { question: 'Cài lại Windows có mất dữ liệu không?', answer: 'Cài sạch thì ổ C bị xóa, mà Desktop, Documents, Downloads đều nằm ở ổ C. Vì vậy phải chép ra trước rồi mới cài. Ổ D thường giữ nguyên được.' },
    { question: 'Thay SSD có phải cài lại máy không?', answer: 'Không bắt buộc. Có thể chép nguyên Windows sang ổ mới. Máy đang lỗi vặt nhiều thì nên cài mới cho sạch rồi đưa dữ liệu về.' },
    { question: 'Mất điện xong máy tính không lên thì làm gì?', answer: 'Rút dây nguồn, bấm giữ nút nguồn khoảng mười giây rồi cắm lại, bật thử. Vẫn không lên thì mang máy ra tiệm để đo bộ nguồn.' },
    { question: 'Máy cũ có đáng sửa không?', answer: 'Máy chỉ chậm vì ổ HDD hoặc thiếu RAM thì đáng. Hỏng bo mạch, hỏng nhiều thứ một lúc thì tiệm nói thật là nên đổi.' },
    { question: 'Sửa máy tính giá bao nhiêu?', answer: 'Tùy bệnh và linh kiện. Xem máy xong tiệm báo trước, anh chị đồng ý mới làm.' },
    { question: 'Sửa máy cho cơ quan có hóa đơn không?', answer: 'Có. Báo tên đơn vị, mã số thuế và chứng từ cần có ngay từ đầu.' },
  ],
  band: { title: 'Máy tính đang chậm hay không lên?', text: 'Chụp màn hình đang lỗi gửi qua Zalo 0966.228.133, hoặc gọi thẳng.' },
};
