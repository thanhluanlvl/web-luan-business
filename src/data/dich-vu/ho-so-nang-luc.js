const VAN_TAI = '/bai-viet/mau-ho-so-nang-luc-cong-ty-van-tai';
const NEN_MONG = '/bai-viet/mau-ho-so-nang-luc-cong-ty-hai-phong';

export default {
  slug: 'thiet-ke-ho-so-nang-luc',
  updated: '2026-12-27',
  crumb: 'Thiết kế hồ sơ năng lực',
  linhVuc: 'ho-so-nang-luc',
  vung: 'hai-phong',
  tenDichVu: 'Thiết kế hồ sơ năng lực tại Hải Phòng',
  tomTat: 'Thiết kế riêng theo ngành, gửi bản xem trước, in màu và đóng quyển tại tiệm.',
  metaTitle: 'Thiết kế hồ sơ năng lực tại Hải Phòng, in màu đóng quyển',
  metaDescription: 'Thiết kế hồ sơ năng lực tại Hải Phòng: profile công ty, brochure, catalogue. Dàn trang riêng theo ngành, gửi bản xem trước, duyệt xong mới in màu, đóng quyển.',
  title: 'Thiết kế hồ sơ năng\u00a0lực tại Hải\u00a0Phòng',
  lead: 'Anh chị gửi giấy phép, danh sách công trình, ảnh, số liệu sẵn có. Tiệm sắp lại thành cuốn dễ đọc, gửi bản xem trước, duyệt xong mới in màu và đóng quyển.',
  image: '/anh/ho-so-nang-luc-mau.webp',
  imageAlt: 'Mẫu hồ sơ năng lực ngành vận tải do tiệm thiết kế, ba trang bày cạnh nhau',
  blocks: [
    {
      kind: 'mau',
      title: 'Mẫu theo từng ngành',
      intro: 'Bấm vào trang để xem lớn. Tên công ty và số liệu trong mẫu là giả định. Hồ sơ thật được thiết kế riêng theo ngành, màu và logo của từng đơn vị.',
      groups: [
        {
          id: 'van-tai',
          title: 'Vận tải',
          ratio: '1131 / 1600',
          description: 'Mỗi trang là một cột cây số: bìa, giới thiệu, đội xe, quy trình một chuyến hàng.',
          images: [
            { src: `${VAN_TAI}/2.webp`, alt: 'Bìa mẫu hồ sơ năng lực công ty vận tải' },
            { src: `${VAN_TAI}/3.webp`, alt: 'Trang giới thiệu, mẫu ngành vận tải' },
            { src: `${VAN_TAI}/4.webp`, alt: 'Trang năng lực đội xe, mẫu ngành vận tải' },
            { src: `${VAN_TAI}/5.webp`, alt: 'Trang quy trình một chuyến hàng, mẫu ngành vận tải' },
          ],
        },
        {
          id: 'nen-mong',
          title: 'Nền móng, xây dựng',
          ratio: '827 / 1169',
          description: 'Góc mỗi trang có vạch đo độ sâu, càng lật càng xuống sâu.',
          images: [
            { src: `${NEN_MONG}/2.webp`, alt: 'Bìa mẫu hồ sơ năng lực công ty nền móng' },
            { src: `${NEN_MONG}/3.webp`, alt: 'Trang giới thiệu và số liệu, mẫu ngành nền móng' },
            { src: `${NEN_MONG}/4.webp`, alt: 'Trang lĩnh vực và thiết bị, mẫu ngành nền móng' },
            { src: `${NEN_MONG}/5.webp`, alt: 'Trang dự án tiêu biểu, mẫu ngành nền móng' },
          ],
        },
      ],
    },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Tiệm nhận làm những gì',
      items: [
        { ten: 'Hồ sơ năng lực, profile công ty', moTa: 'Ngành nghề, giấy phép, nhân sự, máy móc, công trình đã làm, xếp theo thứ tự người đọc cần. Dùng để chào hàng hoặc kèm hồ sơ dự thầu. Phần kê khai dự thầu phải theo mẫu của gói thầu, xem bài [hồ sơ năng lực dự thầu](/ho-so-nang-luc-du-thau).' },
        { ten: 'Brochure, catalogue', moTa: 'Giới thiệu sản phẩm, dịch vụ. Ảnh và thông số xếp cùng một lưới, theo màu nhận diện của đơn vị.' },
        { ten: 'Biểu đồ, sơ đồ tổ chức', moTa: 'Số liệu trong Excel chuyển thành biểu đồ đọc được ngay. Sơ đồ tổ chức vẽ lại cho gọn.' },
        { ten: 'In màu, đóng quyển', moTa: 'In và đóng quyển tại 296 Đặng Cương. Cần in bao nhiêu quyển thì in bấy nhiêu, sau này in thêm vẫn còn tệp.' },
      ],
      ghiChu: 'Thiết kế riêng 50.000đ một trang, in màu 4.000đ một trang, bìa giấy C300 (giấy láng dày) cán mờ 15.000đ. Bộ nhiều trang hoặc in nhiều quyển, anh chị nhắn Zalo để có giá cụ thể.',
    },
    {
      kind: 'bang',
      title: 'Cần gửi gì để bắt đầu',
      intro: 'Có tới đâu gửi tới đó. Thiếu mục nào tiệm hỏi thêm.',
      table: {
        head: ['Phần trong hồ sơ', 'Anh chị gửi'],
        rows: [
          ['Thông tin công ty', 'Tên đầy đủ, mã số thuế, địa chỉ, số điện thoại, logo bản gốc nếu còn'],
          ['Pháp lý', 'Ảnh chụp hoặc bản scan giấy đăng ký kinh doanh, chứng chỉ, giấy phép con'],
          ['Nhân sự, máy móc', 'Số người theo từng bộ phận, danh sách máy, xe, ảnh chụp thật'],
          ['Công trình, hợp đồng đã làm', 'Danh sách trong Excel hay chép tay đều được, kèm ảnh. Tên khách nào không muốn đưa thì báo trước'],
          ['Ảnh', 'Ảnh gốc gửi dạng tệp qua Zalo để không bị nén mờ'],
        ],
      },
    },
    {
      kind: 'buoc',
      title: 'Làm trong bốn bước',
      steps: [
        { title: 'Gửi tài liệu sẵn có', text: 'Qua Zalo 0966.228.133. Ở xa không cần tới tiệm.' },
        { title: 'Xem bản thiết kế', text: 'Tiệm dàn vài trang đầu trước để thống nhất màu và kiểu chữ, rồi mới làm hết cuốn.' },
        { title: 'Đọc lại từng số', text: 'Anh chị soát tên, con số, ảnh. Sai chỗ nào sửa chỗ đó.' },
        { title: 'In và đóng quyển', text: 'Duyệt xong mới in. Tệp thiết kế được giữ lại để lần sau in thêm hoặc cập nhật công trình mới.' },
      ],
    },
  ],
  faqs: [
    { question: 'HSNL là gì?', answer: 'HSNL là viết tắt của hồ sơ năng lực, còn gọi là profile công ty: cuốn giới thiệu ngành nghề, pháp lý, nhân sự, thiết bị và công trình đã làm để gửi khách hàng, đối tác. Hồ sơ năng lực dự thầu là bộ giấy tờ khác, xem bài [hồ sơ năng lực dự thầu](/ho-so-nang-luc-du-thau).' },
    { question: 'Một cuốn hồ sơ năng lực nên dày bao nhiêu trang?', answer: 'Công ty mới, tổ thợ thường 8 trang. Đã có vài dự án thì 12 trang. Nhiều công trình, nhiều máy thì 16 tới 20 trang. Mỗi trang gồm gì xem bài [hồ sơ năng lực gồm những gì](/ho-so-nang-luc-gom-nhung-gi). Gửi tài liệu, tiệm xếp thử mục lục rồi báo số trang trước khi thiết kế.' },
    { question: 'Số trang có phải chẵn không?', answer: 'Đóng ghim giữa thì tổng số trang, tính cả bìa, phải chia hết cho 4. Kiểu đóng khác thì chỉ cần số trang chẵn, vì in hai mặt. Tiệm báo số trang và cách đóng trước khi thiết kế để khỏi thừa trang trắng.' },
    { question: 'Nên làm khổ A4 hay A5?', answer: 'Hai mẫu ở đầu trang làm khổ A4 đứng, dễ kẹp chung với báo giá và giấy tờ. Nhiều bản vẽ, sơ đồ nằm ngang thì chọn A4 ngang. A5 gọn để phát tay, nhưng bảng số và ảnh phải bớt đi.' },
    { question: 'Có được xem trước khi in không?', answer: 'Có. Tiệm gửi bản xem trước qua Zalo, anh chị duyệt xong mới in.' },
    { question: 'Chỉ lấy tệp PDF để gửi email được không?', answer: 'Được. Báo từ đầu là cuốn này để in hay để gửi email, vì bản đem in phải làm dư mép. Lúc nào cần in thì in sau.' },
    { question: 'Đã có tệp thiết kế, chỉ in và đóng quyển có nhận không?', answer: 'Có. Gửi tệp PDF qua Zalo hoặc mang tới 296 Đặng Cương. Tiệm xem số trang, phần dư mép và chữ có nhảy phông không, thấy lệch thì báo trước khi in.' },
    { question: 'Ở phường, xã khác của Hải Phòng có làm được không?', answer: 'Được. Gửi tài liệu và duyệt bản thiết kế đều qua Zalo. In xong nhận tại tiệm hoặc thỏa thuận cách gửi.' },
    { question: 'Chưa có ảnh đẹp thì sao?', answer: 'Ảnh chụp điện thoại đủ sáng, giữ thẳng máy là dùng được. Tiệm chỉ cách chụp xe, máy, công trình cho dễ dàn trang.' },
    { question: 'Có hóa đơn cho công ty không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Cần cuốn hồ sơ để đi chào hàng, gặp đối tác?', text: 'Gửi tài liệu đang có qua Zalo, tiệm xếp thử mục lục và báo số trang.' },
};
