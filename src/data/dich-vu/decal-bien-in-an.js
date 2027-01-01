import { ANH_DUYET_BIEN, ANH_IN_AN } from '../anhViec.js';

/*
 * Làm biển quảng cáo, decal, in ấn tại Hải Phòng. Giữ địa chỉ trang cũ vì đã có trên mạng.
 * Tên trang giữ đủ "in bạt, in decal, làm biển … An Dương" vì địa chỉ này đang có hạng trên Google với cụm đó (xem 27/12/2026).
 * Trong trang thì biển đứng đầu, người Hải Phòng tìm "làm biển quảng cáo" nhiều hơn "in decal". Không ghi giá, không hứa xin phép hộ.
 */
export default {
  slug: 'dich-vu-in-an-quang-cao-an-duong',
  updated: '2027-01-01',
  crumb: 'Làm biển, decal, in ấn',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'Làm biển quảng cáo, decal, in ấn tại Hải Phòng',
  tomTat: 'Biển hiệu alu, chữ nổi, hộp đèn, biển bạt khung sắt, decal kính, decal xe, giấy mời, phong bì, bìa hồ sơ.',
  metaTitle: 'In bạt, in decal, làm biển quảng cáo tại An Dương, Hải Phòng',
  metaDescription: 'Làm biển quảng cáo, in bạt, in decal tại An Dương và khắp Hải Phòng: biển alu, chữ nổi, hộp đèn, decal kính, giấy mời, phong bì. Duyệt mẫu trên ảnh rồi mới làm.',
  title: 'In bạt, in\u00a0decal, làm biển quảng cáo tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm ở An Dương, nhận việc khắp Hải Phòng: biển mặt tiền cửa hàng, biển phòng cơ quan, in bạt, decal kính, rồi tới giấy mời, phong bì, bìa hồ sơ. Mẫu ghép lên ảnh chụp chỗ treo theo đúng kích thước, anh chị duyệt rồi mới làm.',
  image: '/anh/decal-phong-tu-van-hoc-duong.webp',
  imageAlt: 'Tấm decal trang trí phòng tư vấn tâm lý học đường tiệm in và dán cho trường học',
  baiViet: ['lam-bien-quang-cao-cua-hang-an-duong', 'thi-cong-bien-hieu-an-duong', 'in-decal-an-duong', 'chon-vat-lieu-in-bat-decal-ngoai-troi', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet'],
  blocks: [
    { kind: 'anh', title: 'Việc tiệm đã làm', photos: ANH_IN_AN },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Tiệm nhận làm những gì',
      items: [
        { ten: 'Biển quảng cáo, biển hiệu cửa hàng', moTa: 'Biển bạt căng khung sắt, mặt alu, chữ nổi, hộp đèn, biển vẫy. Xem ảnh mặt tiền, đo rồi lên phối cảnh.', to: '/lam-bien-quang-cao-cua-hang-an-duong' },
        { ten: 'In bạt, băng rôn, phông hội trường', moTa: 'Băng rôn treo cổng, phông sân khấu, pano khung sắt. Gửi chữ và khổ, tiệm lên mẫu cho xem trước.', to: '/in-bat-hai-phong' },
        { ten: 'Biển phòng, biển chỉ dẫn, bảng nội quy', moTa: 'Biển chức danh, bảng tên, bảng nội quy, thẻ đeo cho cơ quan, trường học. Cả bộ một kiểu chữ, một màu.' },
        { ten: 'Decal kính, decal xe', moTa: 'Decal mờ che tầm nhìn, chữ cắt dán cửa kính, tên đơn vị và số điện thoại dán hai bên hông xe. Vẽ mẫu theo đúng ô kính thật, chừa tay nắm.', to: '/in-decal-an-duong' },
        { ten: 'Standee đứng cửa, đứng sảnh', moTa: 'Khổ hay làm 0,8 × 1,6 m và 0,8 × 1,8 m. Đặt trước cửa hàng, bàn đón khách, lối vào hội trường. Gió to thì cất vào trong.' },
        { ten: 'Tem nhãn, tem cắt theo đường viền', moTa: 'Tem dán hộp, dán chai, tem bảo hành. Gửi kích thước và ảnh sản phẩm cần dán.' },
        { ten: 'Giấy mời, giấy khen, phong bì, bìa hồ sơ', moTa: 'In theo mẫu của đơn vị hoặc thiết kế mới. Còn mẫu năm trước thì gửi ảnh, tiệm làm lại cho khớp.', to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong' },
        { ten: 'Khung kỷ niệm, biểu trưng, túi quà', moTa: 'Khung ảnh, biểu trưng để bàn, túi giấy in logo cho dịp lễ, tổng kết, tặng khách.' },
      ],
    },
    {
      kind: 'bang',
      title: 'Mặt tiền nào hợp loại biển nào',
      intro: 'Trước khi chọn, trả lời ba câu: treo bao lâu, buổi tối có cần sáng không, chữ có hay đổi không.',
      table: {
        head: ['Loại biển', 'Hợp khi', 'Nên biết trước'],
        rows: [
          ['Biển bạt căng khung sắt', 'Mới mở, nhà thuê, nội dung còn đổi', 'Sau này chỉ thay tấm bạt, giữ khung. Buổi tối phải có đèn rọi từ ngoài'],
          ['Mặt alu gắn chữ nổi', 'Ở lâu một chỗ, muốn mặt tiền gọn', 'Đổi tên phải tháo chữ, dễ lộ lỗ bắt cũ'],
          ['Hộp đèn', 'Bán buổi tối, phố ít đèn đường', 'Hỏi nắp mở nằm ở đâu để sau này thay bộ nguồn'],
          ['Biển vẫy', 'Nhà sát làn xe', 'Nhô ra khỏi mặt nhà nên phải hỏi phường trước'],
        ],
      },
      ghiChu: 'So kỹ từng loại và cách đọc báo giá có ở bài [các loại biển quảng cáo](/thi-cong-bien-hieu-an-duong). Các bước đo, lên phối cảnh, lắp biển có ở trang [thi công biển hiệu, biển quảng cáo tại An Dương](/thi-cong-bien-hieu-bien-quang-cao-an-duong).',
    },
    {
      kind: 'bang',
      title: 'Decal dán chỗ nào được, chỗ nào nên tránh',
      table: {
        head: ['Chỗ dán, chỗ treo', 'Nên làm', 'Nên tránh'],
        rows: [
          ['Kính cửa, vách kính', 'Decal, chữ cắt', 'Dán khi kính còn bụi, còn dầu tay'],
          ['Tường sơn trong nhà', 'Decal nếu tường phẳng, khô, sơn còn chắc. Hay thay thì làm bạt hoặc tấm nhựa in', 'Dán lên tường ẩm, sơn đã phấn. Lúc bóc hay kéo theo lớp sơn'],
          ['Tường ngoài trời', 'Bạt căng khung, biển alu', 'Decal trên tường sần, tường ẩm'],
          ['Thân xe', 'Decal xe, chữ cắt', 'Dán đè lên gioăng, khe cửa'],
          ['Bàn, quầy, mica', 'Decal cán bóng, chữ cắt', 'Dán lên chỗ hay lau bằng cồn, dầu'],
        ],
      },
    },
    {
      kind: 'anh',
      title: 'Phối cảnh gửi khách duyệt',
      intro: 'Biển làm rồi mới sửa thì tốn. Nên tiệm ghép mẫu lên ảnh chụp chỗ treo, xem ban ngày, xem cả lúc lên đèn, ưng rồi mới cắt chữ.',
      photos: ANH_DUYET_BIEN,
    },
    {
      kind: 'buoc',
      title: 'Đặt làm thế nào',
      steps: [
        { title: 'Gửi ảnh và kích thước', text: 'Ảnh chỗ dán, chỗ treo, khổ từng tấm, nội dung chữ, logo gốc.' },
        { title: 'Chọn chất liệu', text: 'Tiệm nói rõ loại decal, loại biển, phần khung, phần lắp có trong báo giá.' },
        { title: 'Duyệt mẫu', text: 'Soát tên, số điện thoại, địa chỉ trên bản mẫu đúng khổ.' },
        { title: 'In, lắp', text: 'Món nhỏ nhận tại tiệm. Biển, decal cần thợ thì hẹn lịch tới lắp.' },
      ],
    },
  ],
  faqs: [
    { question: 'Decal có dán lên tường sơn được không?', answer: 'Được, nếu tường phẳng, khô và lớp sơn còn chắc. Lúc bóc ra decal hay kéo theo lớp sơn, nên chỗ nào sẽ thay thường xuyên thì làm bạt hoặc tấm nhựa in cho dễ gỡ.' },
    { question: 'Chưa có mẫu thiết kế thì có làm được không?', answer: 'Được. Gửi nội dung, logo, hình và kích thước, tiệm lên mẫu rồi gửi duyệt trước khi in.' },
    { question: 'In ít có nhận không?', answer: 'Có. Cần một tấm decal, vài chục giấy mời vẫn nhận. Món lẻ anh chị ghé tiệm lấy.' },
    { question: 'Biển cũ còn khung, chỉ thay mặt bạt được không?', answer: 'Được, nếu khung sắt còn cứng và mối hàn chưa gỉ. Gửi ảnh biển đang treo, khổ khung đo từng cạnh và nội dung mới. Biển ở trên cao thì đừng tự trèo đo, để đội thi công tới xem.' },
    { question: 'Báo giá biển hiệu gồm những gì?', answer: 'Báo giá nói rõ đã gồm khung, mặt biển, chữ, đèn, vận chuyển và công lắp hay chưa, để anh chị so được với chỗ khác.' },
    { question: 'Làm biển quảng cáo có phải xin phép không?', answer: 'Tùy loại biển và khổ biển. Có loại chỉ cần làm đúng quy định, có loại phải làm thủ tục trước khi lắp. Đọc bài [treo băng rôn, biển quảng cáo ở Hải Phòng cần biết](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet) rồi hỏi Sở Văn hóa, Thể thao và Du lịch hoặc phường trước khi đặt.' },
    { question: 'Tiệm nhận làm ở đâu?', answer: 'Biển, decal, in ấn nhận khách ở khắp Hải Phòng. Việc cần thợ tới lắp thì xem khoảng cách rồi hẹn lịch.' },
    { question: 'Có hóa đơn cho cơ quan, trường học không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Cần cái biển, tấm decal hay tập giấy mời?', text: 'Gửi ảnh và kích thước qua Zalo 0966.228.133.' },
};
