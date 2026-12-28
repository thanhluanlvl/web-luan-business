/*
 * Tự động hóa công việc văn phòng, cửa hàng tại Hải Phòng.
 * Tên trang luôn có chữ "công việc văn phòng, cửa hàng": "tự động hóa Hải Phòng" đứng một mình kéo nhầm người tìm PLC, việc làm kỹ sư.
 * Chỉ kể việc đang chạy thật ở tiệm; không ghi giá, số khách, thời gian làm; việc nào người vẫn quyết thì nói rõ.
 */
export default {
  slug: 'tu-dong-hoa-doanh-nghiep-hai-phong',
  updated: '2026-12-27',
  crumb: 'Tự động hóa công việc',
  linhVuc: 'tu-dong-hoa',
  vung: 'hai-phong',
  tenDichVu: 'Tự động hóa công việc văn phòng, cửa hàng tại Hải Phòng',
  tomTat: 'Trợ lý AI nhận tin Zalo, giao và nhắc việc, nhập phiếu mua hàng, dò tiền về, theo dõi công nợ.',
  metaTitle: 'Tự động hóa công việc văn phòng, cửa hàng tại Hải Phòng',
  metaDescription: 'Tự động hóa công việc văn phòng, cửa hàng tại Hải Phòng: trợ lý AI đọc tin Zalo, nhắc việc, nhập phiếu, dò tiền về, báo cáo cuối ngày. Zalo 0966.228.133.',
  title: 'Tự động hóa công việc văn phòng, cửa hàng tại Hải\u00a0Phòng',
  lead: 'Tiệm ở 296 Đặng Cương, An Dương, nhận làm tự động hóa cho văn phòng, cửa hàng khắp Hải Phòng: giao cho máy việc nhận tin khách, nhắc lịch, nhập phiếu, dò tiền về. Chốt giá, ký hóa đơn, chuyển tiền vẫn là người. Tiệm đang dùng cách này cho chính việc của mình.',
  image: '/anh/tu-dong-hoa-tro-ly-zalo.webp',
  imageAlt: 'Màn hình trợ lý AI trả lời tin Zalo của khách, dựng lại với tên giả',
  imageRatio: '8 / 5',
  baiViet: ['tu-dong-hoa-doanh-nghiep-tro-ly-ai-hai-phong', 'chatbot-zalo-ai-cho-cua-hang', 'giao-viec-tren-nhom-zalo', 'doi-chieu-chuyen-khoan-cong-no', 'thong-bao-doanh-thu-ho-kinh-doanh-2026', 'chuyen-so-thanh-chu-excel'],
  soBai: 7,
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Những việc giao được cho máy',
      intro: 'Việc nào dưới đây cũng đang chạy ở tiệm. Bấm vào tên việc để đọc thêm.',
      items: [
        { ten: 'Trả lời tin Zalo của khách', moTa: 'Đọc cả cụm tin như một ý, hỏi thêm chỗ còn thiếu, ghi thành việc. Chào hỏi, chuyện riêng thì máy im.', to: '/chatbot-zalo-ai-cho-cua-hang' },
        { ten: 'Giao việc, nhắc việc cho thợ', moTa: 'Mỗi việc một mã, xếp theo khu vực, sáng nhắc việc trong ngày. Thợ thả tim là nhận, nhắn một câu là xong.', to: '/giao-viec-tren-nhom-zalo' },
        { ten: 'Dò tiền về, theo dõi công nợ', moTa: 'Có khoản chuyển vào là tìm khách, tìm tờ hóa đơn khớp. Cuối tháng gom bảng nợ từng khách cho chủ duyệt rồi mới gửi.', to: '/doi-chieu-chuyen-khoan-cong-no' },
        { ten: 'Nhập phiếu mua hàng từ ảnh', moTa: 'Chụp phiếu gửi vào nhóm. Máy đọc từng dòng, khớp mã hàng, cộng đúng tổng trên phiếu mới nhập kho.', to: '/kho-bi-am' },
        { ten: 'Báo cáo cuối ngày', moTa: 'Tiền mặt, chuyển khoản, khách còn nợ, việc còn dở gom thành một tin ngắn đọc trên điện thoại.', to: '/bao-cao-cuoi-ngay-cua-hang' },
        { ten: 'Hóa đơn, sổ sách hộ kinh doanh', moTa: 'Canh hộp thư email lấy hóa đơn mua vào, soạn sẵn tờ nháp bán ra từ sổ. Ký phát hành là việc của người.', to: '/tu-dong-hoa-doanh-nghiep-tro-ly-ai-hai-phong' },
        { ten: 'Chốt số máy photocopy cho thuê', moTa: 'Máy có mạng thì tự đọc số đếm. Máy không có mạng thì chụp màn hình gửi vào nhóm, máy đọc số trong ảnh.', to: '/cho-thue-may-photocopy-an-duong' },
        { ten: 'Giữ ảnh, tệp khách gửi', moTa: 'Ảnh mẫu, tệp in chép sang kho riêng ngay khi tới, vài tháng sau vẫn tìm lại được theo tên việc.', to: '/file-zalo-het-han' },
      ],
    },
    {
      kind: 'bang',
      title: 'Máy làm tới đâu, người giữ phần nào',
      intro: 'Việc nào sai mà khó gỡ thì máy dừng lại hỏi. Danh sách này anh chị tự đặt.',
      table: {
        head: ['Việc', 'Máy làm', 'Người quyết'],
        rows: [
          ['Tin nhắn của khách', 'Đọc, hỏi thêm chỗ còn thiếu, ghi thành việc, nhắc khi chưa ai làm', 'Chốt giá, giảm giá, nhận việc lớn, gặp khách đang bực'],
          ['Việc của thợ', 'Ghi mã, xếp theo khu vực, nhắc việc quá hẹn', 'Cử ai đi, đổi lịch'],
          ['Phiếu mua hàng', 'Đọc ảnh, khớp mã hàng, đối tổng, nhập kho', 'Duyệt trả tiền, xem phiếu lệch và món lạ'],
          ['Tiền về', 'Dò khoản chuyển vào với công nợ, ghi khoản khớp', 'Gỡ khoản chưa khớp, duyệt bảng nợ trước khi gửi'],
          ['Hóa đơn', 'Lấy hóa đơn mua vào, soạn nháp bán ra', 'Quyết xuất cho ai, ký phát hành'],
        ],
      },
    },
    {
      kind: 'chu',
      title: 'Tiệm tự dùng trước, rồi mới nói với khách',
      paragraphs: [
        'Tiệm in ấn, sửa máy, cho thuê photocopy, tự ghi sổ và tự thu công nợ, nên những việc kể trên là việc của chính tiệm. Anh chị ghé 296 Đặng Cương thì hỏi được từng việc đang chạy ra sao, hỏi cả những lần nó sai.',
        'Màn hình thật có tên và số tiền của khách, nên ảnh trên trang này đều dựng lại với tên giả. Dữ liệu của anh chị rồi cũng được giữ như vậy.',
        'Ở tiệm, thợ vẫn dùng nhóm Zalo như trước, chỉ thêm phần máy đọc và ghi. Nơi của anh chị giữ được Zalo, Excel đang dùng tới đâu thì phải xem cách làm hiện tại mới trả lời được.',
        'Chưa biết nên làm việc nào trước, anh chị đọc bài [việc nào giao được cho máy, việc nào phải để người làm](/tu-dong-hoa-doanh-nghiep-tro-ly-ai-hai-phong), trong đó có bảy câu tự hỏi và những chỗ nó hay hỏng.',
      ],
      image: { src: '/anh/tu-dong-hoa-danh-sach-viec.webp', alt: 'Danh sách việc của thợ xếp theo khu vực trên màn hình, dựng lại với tên giả', caption: 'Danh sách việc trong ngày. Màn hình dựng lại, tên và nơi là giả.' },
    },
    {
      kind: 'bang',
      title: 'Loại hình nào nên bắt đầu từ việc gì',
      intro: 'Gợi ý rút từ những việc tiệm đã tự làm, để anh chị hình dung. Vào việc thật thì xem nơi của anh chị rồi mới chốt.',
      table: {
        head: ['Loại hình', 'Nên làm trước', 'Làm tiếp'],
        rows: [
          ['Tiệm in, quảng cáo, thiết kế', 'Giữ tệp khách gửi, giao việc cho thợ', 'Nhận tin khách'],
          ['Sửa chữa, lắp đặt', 'Giao việc, ghi sổ việc đã xong', 'Nhận tin khách'],
          ['Vật liệu, văn phòng phẩm, linh kiện', 'Nhập phiếu mua, theo dõi công nợ', 'Canh hóa đơn mua vào'],
          ['Cho thuê máy, kho, phòng trọ', 'Chốt số bằng ảnh màn hình, đồng hồ', 'Bảng thu cuối tháng'],
          ['Vận tải, giao hàng', 'Xếp việc theo khu vực, nhắc hẹn', 'Công nợ, gửi chứng từ'],
          ['Công ty nhỏ, kế toán làm bán thời gian', 'Hóa đơn mua vào, bán ra', 'Sao lưu dữ liệu'],
        ],
      },
    },
    {
      kind: 'bang',
      title: 'Chuẩn bị gì trước khi làm',
      intro: 'Có tới đâu đưa tới đó. Dọn xong phần này thì việc nào làm sau cũng nhẹ hơn.',
      table: {
        head: ['Cần có', 'Để làm gì'],
        rows: [
          ['Danh sách khách, mỗi người một mã, kèm đơn vị và cách xưng hô', 'Máy nhận đúng người, không gửi nhầm chuyện tiền'],
          ['Danh mục hàng, mỗi món một tên', 'Phiếu mua, sổ bán và hóa đơn khớp nhau'],
          ['Zalo công việc tách khỏi Zalo riêng', 'Chuyện nhà không lẫn vào việc'],
          ['Danh sách “gặp cái này thì dừng lại hỏi”, chủ tự viết', 'Máy biết lúc nào phải gọi người'],
          ['Một người duyệt, và người thay khi chủ vắng', 'Câu máy hỏi lên có người trả lời'],
        ],
      },
    },
    {
      kind: 'buoc',
      title: 'Tự động hóa bắt đầu từ một việc',
      steps: [
        { title: 'Kể việc đang tốn giờ', text: 'Nhắn Zalo 0966.228.133: việc nào ngày nào cũng làm, ai làm, hay sót ở đâu.' },
        { title: 'Chọn một việc làm trước', text: 'Việc có quy tắc rõ, sai thì sửa lại được. Tiệm báo cách làm và chi phí của riêng việc đó.' },
        { title: 'Chạy song song với cách cũ', text: 'Máy làm, người vẫn làm như trước để đối chiếu. Sai chỗ nào sửa chỗ đó.' },
        { title: 'Giao hẳn, rồi làm sang việc khác', text: 'Khi hai bên khớp nhau thì bỏ cách cũ. Việc sau dùng lại danh sách khách, danh mục hàng của việc trước.' },
      ],
    },
  ],
  faqs: [
    { question: 'Tự động hóa doanh nghiệp là gì?', answer: 'Là để phần mềm và trợ lý AI làm những việc lặp lại, có quy tắc rõ: nhận tin, nhắc việc, nhập phiếu, dò tiền về, gom số liệu. Người giữ phần cần quyết định.' },
    { question: 'Tiệm có làm tự động hóa nhà máy, PLC, robot không?', answer: 'Không. Tiệm làm phần giấy tờ, tin nhắn, sổ sách của văn phòng, cửa hàng, hộ kinh doanh.' },
    { question: 'Máy trả lời sai thì sao?', answer: 'Giá, tiền, hóa đơn sai thì khó gỡ nên máy không tự quyết, phải hỏi người. Những việc còn lại sai thì sửa, rồi ghi thành quy tắc để lần sau không lặp lại.' },
    { question: 'Có thay hết nhân viên không?', answer: 'Không. Máy nhận phần chép tay, nhắc miệng, dò số. Đi làm, gặp khách, chốt giá vẫn là người.' },
    { question: 'Khách có biết đang nói chuyện với máy không?', answer: 'Phải cho khách biết. Luật Trí tuệ nhân tạo đòi như vậy, nên câu trả lời đầu tiên cần xưng rõ là trợ lý AI. Gặp chuyện khó, máy chuyển cho người.' },
    { question: 'Mất mạng, mất điện thì sao?', answer: 'Tin tới trong lúc mất mạng có thể không lấy lại được. Vì vậy máy ghi lại khoảng thời gian bị mất để người mở Zalo xem. Thứ cả cửa hàng dùng hằng ngày thì nên đặt ở máy chủ thuê, vì đặt ở máy bàn thì mất điện là đứng hết.' },
    { question: 'Máy có gửi nhầm chuyện tiền nong sang khách khác không?', answer: 'Tin có số tiền, giấy tờ chỉ gửi cho người đã gắn đúng đơn vị. Không chắc người nhận là ai thì máy dừng lại hỏi.' },
    { question: 'Làm mất bao lâu, chi phí thế nào?', answer: 'Tiền thường gồm công dựng, phí dùng AI, phí phần mềm hoặc máy chủ thuê, và công chăm về sau. Công chăm hay bị quên: đổi giá, thêm mặt hàng, sửa câu trả lời lệch. Lâu hay mau tùy việc và tùy số liệu đang nằm ở đâu. Nhắn Zalo 0966.228.133 kể việc đang mất thời gian nhất, tiệm xem rồi báo cụ thể cho từng việc.' },
    { question: 'Cửa hàng nhỏ, mỗi ngày vài tin thì có nên làm không?', answer: 'Chưa cần. Trả lời kịp bằng tay thì lên gói zBusiness miễn phí, bật [phần trả lời tự động của Zalo](/tra-loi-tin-nhan-zalo-tu-dong) là đủ. Nên làm khi ngày nào cũng sót tin, sót phiếu, hoặc tối nào cũng phải ngồi lại ghi sổ.' },
    { question: 'Ở ngoài An Dương có làm được không?', answer: 'Được. Tiệm nhận tự động hóa cho doanh nghiệp, cửa hàng, hộ kinh doanh khắp Hải Phòng. Cần gặp để xem quy trình thì hẹn trước qua Zalo.' },
  ],
  band: { title: 'Việc nào đang làm anh chị mất thời gian nhất?', text: 'Kể qua Zalo hoặc gọi 0966.228.133. Tiệm nói thật việc đó giao được cho máy hay chưa.' },
};
