/*
 * Trang dịch vụ "In bạt tại Hải Phòng" (anh Luân 26/12/2026: mảng in bạt mở rộng ra cả Hải Phòng).
 * Cùng khuôn SegmentLanding. Không ghi giá, không hứa giao miễn phí: đơn lẻ nhận tại tiệm,
 * đơn lớn hoặc cần lắp đặt thì thỏa thuận giao, lắp tận nơi.
 */
const ANH = '/bai-viet/thi-cong-bat-decal-hop-tuyen-truyen-an-duong';

export const printingLanding = {
  slug: 'in-bat-hai-phong',
  theme: 'advertising',
  areaServed: 'Hải Phòng',
  metaTitle: 'In bạt tại Hải Phòng | Băng rôn, phông, pano, decal | 0966 228 133',
  metaDescription: 'In bạt tại Hải Phòng: băng rôn, phông sân khấu, phông hội nghị, pano khung sắt, bạt hộp, decal. Thiết kế miễn phí bản duyệt, in khổ lớn, căng khung và lắp đặt. Gọi, Zalo 0966.228.133.',
  eyebrow: 'IN BẠT KHỔ LỚN CHO KHÁCH KHẮP HẢI PHÒNG',
  title: 'In bạt tại Hải Phòng',
  description: 'Băng rôn, phông hội nghị, phông sân khấu, pano, bạt hộp và decal cho cơ quan, trường học, cửa hàng, sự kiện ở mọi phường xã Hải Phòng. Gửi nội dung qua Zalo, duyệt mẫu rồi mới in.',
  heroImage: `${ANH}/2.webp`,
  heroImageAlt: 'Băng rôn bạt căng khung trên cổng, in bạt tại Hải Phòng',
  heroImagePosition: 'center',
  heroHighlights: ['Đặt in qua Zalo từ bất cứ đâu ở Hải Phòng', 'Duyệt mẫu chữ, màu trước khi in', 'Căng khung, lắp đặt tận nơi'],
  trustTitle: 'Ở xa vẫn đặt in được như đứng tại tiệm',
  trustIntro: 'Phần lớn khách gửi nội dung và kích thước qua Zalo. Bên em lên mẫu, gửi ảnh duyệt, in xong chụp ảnh thành phẩm trước khi giao.',
  trustPoints: [
    { title: 'Nhận việc qua Zalo', description: 'Gửi ảnh vị trí, kích thước, nội dung chữ và ngày cần dùng vào Zalo 0966.228.133. Chưa đo được thì bên em hướng dẫn đo.' },
    { title: 'Duyệt mẫu trước khi in', description: 'Gửi bản thiết kế để soát tên đơn vị, ngày tháng, màu nền. Anh chị chốt rồi mới đưa vào máy in.' },
    { title: 'Kiểu phông nhà nước quen tay', description: 'Phông hội nghị nền đỏ chữ vàng, băng rôn chào mừng, khẩu hiệu tuyên truyền: làm thường xuyên cho các phường, trường, đoàn thể.' },
    { title: 'Giao, lắp theo đơn', description: 'Đơn lẻ nhận tại tiệm 296 Đặng Cương, An Dương. Đơn lớn, phông sân khấu, pano cần lắp thì thỏa thuận giao và thi công tận nơi.' },
  ],
  servicesTitle: 'Những loại bạt hay làm',
  servicesIntro: 'Nói cho bên em biết treo ở đâu, dùng bao lâu, bên em chọn loại bạt và cách gia công cho hợp.',
  services: [
    {
      title: 'Băng rôn, khẩu hiệu',
      description: 'Băng rôn chào mừng, chúc Tết, tuyên truyền ngày lễ; in một hoặc hai mặt, căng khung cổng hoặc luồn dây treo đường.',
      image: `${ANH}/4.webp`,
      imageAlt: 'Băng rôn chào mừng căng trên cổng',
      href: '/in-bat-chat-luong-cao-an-duong',
      label: 'Xem cách in bạt bền màu',
    },
    {
      title: 'Phông hội nghị, sân khấu',
      description: 'Phông đại hội, hội nghị, lễ kỷ niệm, tổng kết năm học; dàn chữ theo đúng khổ hội trường, logo hai bên.',
      image: '/article_banner_printing.png',
      imageAlt: 'In phông hội nghị khổ lớn tại Hải Phòng',
      href: '/in-bat-gia-re-an-duong',
      label: 'Xem lựa chọn tiết kiệm',
    },
    {
      title: 'Pano, bạt hộp ngoài trời',
      description: 'Pano khung sắt, hộp bạt bốn mặt đặt vỉa hè, biển bạt mặt tiền; tính chịu gió và vị trí đặt trước khi làm khung.',
      image: `${ANH}/1.webp`,
      imageAlt: 'Hộp bạt bốn mặt đặt ngoài trời',
      href: '/chon-vat-lieu-in-bat-decal-ngoai-troi',
      label: 'Chọn vật liệu ngoài trời',
    },
    {
      title: 'Decal, tem dán',
      description: 'Decal kính cửa hàng, decal dán xe, tem nhãn cắt bế; đi kèm bạt khi làm trọn một mặt tiền.',
      image: '/article_decal_application.png',
      imageAlt: 'In và dán decal kính',
      href: '/in-decal-an-duong',
      label: 'Xem dịch vụ in decal',
    },
  ],
  proofEyebrow: 'ẢNH THẬT TẠI NƠI LẮP',
  proofTitle: 'Làm cho cơ quan, trường học, cửa hàng quanh năm',
  proofParagraphs: [
    'Cuối năm, dịp lễ, đại hội là lúc cần bạt nhiều nhất và gấp nhất. Gửi việc sớm vài ngày để có thời gian duyệt mẫu và căng khung cho phẳng.',
    'Mỗi vị trí treo một khác: cổng, tường, sân khấu, vỉa hè. Bên em hỏi chỗ treo trước khi in để chọn khoen, gấp mép hay khung cho đúng.',
  ],
  proofBullets: ['In khổ lớn, mực bền màu ngoài trời', 'Có hóa đơn cho đơn vị', 'Nhận cả đơn ít và đơn số lượng'],
  processTitle: 'Đặt in bạt trong 4 bước',
  process: [
    { title: 'Nhắn Zalo 0966.228.133', description: 'Gửi kích thước, nội dung, ảnh chỗ treo, ngày cần dùng và nơi nhận.' },
    { title: 'Duyệt mẫu', description: 'Bên em lên mẫu và báo giá theo kích thước, gia công, phần lắp đặt.' },
    { title: 'In và gia công', description: 'In khổ lớn, đóng khoen, gấp mép hoặc căng khung theo cách treo.' },
    { title: 'Nhận hoặc lắp đặt', description: 'Lấy tại tiệm, hoặc bên em giao và lắp với đơn lớn, phông sân khấu, pano.' },
  ],
  faqs: [
    { question: 'Ở quận, huyện khác của Hải Phòng có đặt in bạt được không?', answer: 'Được. Anh chị gửi nội dung và kích thước qua Zalo 0966.228.133, duyệt mẫu qua ảnh. Đơn lẻ nhận tại tiệm; đơn lớn hoặc cần lắp đặt thì bên em thỏa thuận giao, lắp tận nơi.' },
    { question: 'Có thiết kế luôn không?', answer: 'Có. Gửi chữ, logo, ảnh cần đưa vào; bên em dàn mẫu cho cân khổ và gửi duyệt trước khi in.' },
    { question: 'In bạt bao lâu thì xong?', answer: 'Tùy số lượng và có căng khung hay không. Nhắn ngày cần dùng ngay từ đầu để bên em xếp lịch và báo lại có kịp không.' },
    { question: 'Giá in bạt tính thế nào?', answer: 'Tính theo mét vuông, khác nhau giữa chỉ in, in kèm căng khung hay làm pano khung sắt, và theo số lượng. Gửi kích thước để được báo giá cụ thể.' },
  ],
  finalEyebrow: 'IN BẠT TẠI HẢI PHÒNG',
  finalTitle: 'Cần băng rôn, phông hay pano? Gửi kích thước qua Zalo 0966.228.133.',
};
