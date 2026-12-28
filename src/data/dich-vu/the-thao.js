/*
 * Đồ thể thao, trọn gói giải bóng đá. Ảnh mẫu ở public/the-thao.
 * Không đưa lên: ảnh có ghi giá, có tên hoặc logo nơi bán, có tên giải, tên đơn vị của người khác.
 * Ảnh áo là ảnh mẫu của hãng, tên dòng áo in sẵn trên ảnh, có từ bản web trước nên giữ.
 */
const anh = (src, alt) => ({ src, thumb: src.replace('.webp', '-nho.webp'), alt });

const AO = [
  ['/the-thao/trang-phuc-27.webp', 'xanh ngọc'],
  ['/the-thao/trang-phuc-28.webp', 'xanh ya'],
  ['/the-thao/trang-phuc-29.webp', 'đỏ'],
  ['/the-thao/trang-phuc-30.webp', 'trắng'],
  ['/the-thao/trang-phuc-32.webp', 'hồng phấn'],
  ['/the-thao/trang-phuc-47.webp', 'kem'],
  ['/the-thao/trang-phuc-39.webp', 'xanh thiên thanh'],
  ['/the-thao/trang-phuc-43.webp', 'hồng phấn'],
  ['/the-thao/trang-phuc-44.webp', 'trắng'],
  ['/the-thao/trang-phuc-45.webp', 'vàng đỏ'],
  ['/the-thao/trang-phuc-46.webp', 'tím nhạt'],
];
// Môn ghi theo hình khắc trên huy chương; bộ trơn thì để trống
const HUY_CHUONG = [
  ['/the-thao/huy-chuong-01.webp'],
  ['/the-thao/huy-chuong-02.webp'],
  ['/the-thao/huy-chuong-03.webp', 'bóng đá'],
  ['/the-thao/huy-chuong-05.webp'],
  ['/the-thao/huy-chuong-06.webp'],
  ['/the-thao/huy-chuong-07.webp'],
  ['/the-thao/huy-chuong-08.webp'],
  ['/the-thao/huy-chuong-10.webp'],
  ['/the-thao/huy-chuong-11.webp'],
  ['/the-thao/huy-chuong-12.webp'],
  ['/the-thao/huy-chuong-13.webp'],
  ['/the-thao/huy-chuong-14.webp', 'bơi lội'],
  ['/the-thao/huy-chuong-15.webp'],
  ['/the-thao/huy-chuong-16.webp', 'bóng đá'],
  ['/the-thao/huy-chuong-18.webp', 'chạy bộ'],
  ['/the-thao/huy-chuong-19.webp', 'bóng rổ'],
  ['/the-thao/huy-chuong-23.webp', 'cầu lông'],
  ['/the-thao/huy-chuong-24.webp', 'pickleball'],
  ['/the-thao/huy-chuong-25.webp', 'pickleball'],
  ['/the-thao/huy-chuong-26.webp', 'pickleball'],
];
const CUP = [
  '/the-thao/cup-01.webp',
  '/the-thao/cup-02.webp',
  '/the-thao/cup-03.webp',
  '/the-thao/cup-04.webp',
  '/the-thao/cup-05.webp',
  '/the-thao/cup-06.webp',
  '/the-thao/cup-09.webp',
  '/the-thao/cup-10.webp',
  '/the-thao/cup-14.webp',
  '/the-thao/cup-15.webp',
];

export default {
  slug: 'do-the-thao-giai-bong-da',
  updated: '2026-12-27',
  crumb: 'Đồ thể thao, giải bóng đá',
  linhVuc: 'in-bat',
  vung: 'tai-tiem',
  tenDichVu: 'In áo bóng đá, cúp, huy chương tại An Dương, Hải Phòng',
  tomTat: 'Áo đấu in tên số, cúp, huy chương, cờ lưu niệm, băng rôn, phông khai mạc.',
  metaTitle: 'In áo bóng đá, cúp, huy chương tại An Dương, Hải Phòng',
  metaDescription: 'In áo bóng đá theo tên, số từng đội tại An Dương, Hải Phòng; thêm bóng, cúp, huy chương, cờ lưu niệm, băng rôn khai mạc cho giải phong trào. Zalo 0966.228.133.',
  title: 'In áo bóng đá, cúp, huy chương cho giải phong trào tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Áo đấu in tên số, bóng, cúp, huy chương, cờ lưu niệm, băng rôn và phông khai mạc cho giải của cơ quan, trường học, tổ dân phố ở An Dương, Hải Phòng. Ban tổ chức chỉ làm việc với một chỗ.',
  image: '/the-thao/huy-chuong-06.webp',
  imageAlt: 'Bộ huy chương đồng, bạc, vàng đeo dây đỏ, xanh lá, xanh dương, mặt để trống chỗ ghi tên giải',
  soBai: 3,
  blocks: [
    {
      kind: 'mau',
      title: 'Chọn mẫu',
      intro: 'Bấm vào ảnh để xem lớn. Ưng mẫu nào thì chụp màn hình gửi Zalo 0966.228.133 để hỏi hàng còn, số lượng và giá.',
      groups: [
        {
          id: 'trang-phuc',
          title: 'Quần áo',
          ratio: '1',
          description: 'Quần áo bóng đá nhiều mẫu, nhiều màu, size S đến 3XL. In tên, số và logo đội theo danh sách.',
          images: AO.map(([src, mau]) => anh(src, `Bộ quần áo bóng đá màu ${mau}`)),
        },
        {
          id: 'huy-chuong',
          title: 'Huy chương',
          ratio: '1',
          description: 'Bộ vàng, bạc, đồng nhiều kiểu dáng, dán tem hoặc khắc tên giải.',
          images: HUY_CHUONG.map(([src, mon], i) => anh(src, mon ? `Bộ huy chương ${mon}, vàng, bạc, đồng, mẫu ${i + 1}` : `Bộ huy chương vàng, bạc, đồng, mẫu ${i + 1}`)),
        },
        {
          id: 'cup',
          title: 'Cúp',
          ratio: '3 / 4',
          description: 'Cúp màu vàng, màu bạc, nhiều cỡ cho đội vô địch, á quân và giải cá nhân.',
          images: CUP.map((src, i) => anh(src, `Cúp thể thao mẫu ${i + 1}`)),
        },
      ],
    },
    {
      kind: 'viec',
      title: 'Một giải cần những gì',
      items: [
        { ten: 'Đồ thi đấu', moTa: 'Quần áo, tất, giày, găng thủ môn, bóng size 4, size 5. Tiệm gửi bảng size theo chiều cao, cân nặng qua Zalo.' },
        { ten: 'Đồ trao giải', moTa: 'Cúp, huy chương, cờ lưu niệm, bảng giải thưởng, giải vua phá lưới, thủ môn, cầu thủ xuất sắc.' },
        { ten: 'Trang trí khai mạc', moTa: 'Băng rôn, phông sân khấu, bảng tên đội in cùng một màu, cùng một tên giải. Cách đặt bạt xem ở [trang in bạt](/in-bat-hai-phong).' },
      ],
    },
    {
      kind: 'buoc',
      title: 'Chuẩn bị đồ cho giải',
      steps: [
        { title: 'Gửi thông tin giải', text: 'Tên giải, số đội, số cầu thủ mỗi đội, ngày khai mạc.' },
        { title: 'Chọn mẫu', text: 'Màu áo từng đội, loại bóng, cúp, huy chương, cờ lưu niệm.' },
        { title: 'Duyệt chữ in', text: 'Soát danh sách tên, số áo, size, logo, chữ trên cờ và phông trước khi in.' },
        { title: 'Kiểm đếm, giao đồ', text: 'Đếm đủ theo từng đội, so với danh sách rồi mới giao.' },
      ],
    },
  ],
  faqs: [
    { question: 'Có in tên, số cầu thủ lên áo không?', answer: 'Có. Anh chị gửi danh sách tên, số và size của từng cầu thủ. Tiệm gửi lại bản duyệt trước khi in.' },
    { question: 'Giá quần áo, cúp, huy chương thế nào?', answer: 'Tùy mẫu, số lượng và phần in kèm. Gửi mẫu đã chọn và số lượng qua Zalo 0966.228.133 để được báo giá.' },
    { question: 'Có làm cờ lưu niệm, băng rôn, phông theo tên giải không?', answer: 'Có. Tiệm thiết kế và in cờ lưu niệm, băng rôn, phông sân khấu, bảng giải thưởng theo tên giải, logo và màu của ban tổ chức.' },
    { question: 'Nên đặt trước bao lâu?', answer: 'Càng sớm càng dễ chọn đủ màu, đủ size. Nhắn ngày khai mạc ngay từ đầu, tiệm xem hàng rồi báo có kịp không.' },
    { question: 'Nhận đồ ở đâu?', answer: 'Nhận tại 296 Đặng Cương, An Dương. Giải đông đội, nhiều thùng thì hẹn lịch giao.' },
    { question: 'Có hóa đơn cho cơ quan, trường học không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Sắp tổ chức giải bóng đá?', text: 'Gửi tên giải, số đội và ngày khai mạc qua Zalo, tiệm lập danh sách đồ cần chuẩn bị.' },
};
