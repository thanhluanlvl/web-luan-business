/*
 * In phong bì, kẹp file, thiệp cưới, nhãn vở, in tài liệu tại An Dương (mở 01/01/2027, chủ tiệm dặn thêm các cụm này).
 * Khổ phong bì, kiểu kẹp file lấy từ sổ việc của tiệm. Không ghi giá, không hứa giờ xong, món lẻ nhận tại tiệm.
 * Thiệp cưới, nhãn vở chưa có ảnh thật: có ảnh thì thêm vào ANH_IN_GIAY (giữ mỗi hàng đủ ba ô).
 */
const A = (ten) => `/anh/${ten}.webp`;

const ANH_IN_GIAY = [
  { src: A('phong-bi-in-theo-mau-co-quan'), wide: true, alt: 'Phong bì trắng in tên cơ quan màu xanh dương đặt trên bàn gỗ cạnh cây bút', caption: 'Phong bì in tên cơ quan, làm theo mẫu khách đang dùng' },
  { src: A('bia-kep-ho-so-truong-hoc'), alt: 'Chồng bìa kẹp hồ sơ màu xanh in tên và biểu trưng trường học', caption: 'Kẹp file in tên và biểu trưng trường' },
  { src: A('minh-hoa-phong-bi-kep-file-tai-lieu'), wide: true, alt: 'Ảnh minh họa: hai bìa kẹp hồ sơ xanh mở ra, chồng phong bì trắng, tập tài liệu gáy lò xo và tập dán gáy trên bàn gỗ', caption: 'Ảnh minh họa: kẹp file, phong bì, tài liệu đóng quyển đặt cùng một bộ' },
  { src: A('minh-hoa-thiep-cuoi-do-nhu-vang'), alt: 'Ảnh minh họa: thiệp cưới đỏ đô họa tiết hoa sen nhũ vàng, ruột thiệp màu kem và phong bì cùng bộ', caption: 'Ảnh minh họa: thiệp cưới, ruột thiệp và phong bì cùng bộ' },
  { src: A('minh-hoa-nhan-vo-hoc-sinh'), alt: 'Ảnh minh họa: tờ nhãn vở mười ô có hình con vật, ba cuốn vở đã dán nhãn và mấy cây bút chì màu', caption: 'Ảnh minh họa: một tờ nhãn vở và vở đã dán nhãn' },
];

export default {
  slug: 'in-phong-bi-kep-file-thiep-cuoi-an-duong',
  updated: '2027-01-01',
  crumb: 'In phong bì, kẹp file, thiệp cưới',
  linhVuc: 'in-bat',
  vung: 'tai-tiem',
  tenDichVu: 'In phong bì, kẹp file, thiệp cưới, nhãn vở, in tài liệu tại An Dương',
  tomTat: 'In phong bì tên cơ quan, kẹp file, thiệp cưới, nhãn vở, giấy mời, in và photo tài liệu, đóng quyển.',
  metaTitle: 'In phong bì, kẹp file, thiệp cưới, nhãn vở tại An Dương',
  metaDescription: 'In phong bì, kẹp file, thiệp cưới, nhãn vở, in ấn tài liệu tại An Dương, Hải Phòng. Gửi mẫu qua Zalo, tiệm dàn chữ, anh chị soát bản xem trước rồi mới in.',
  title: 'In phong bì, kẹp file, thiệp cưới, nhãn vở, in tài liệu tại An\u00a0Dương',
  lead: 'Tiệm ở 296 Đặng Cương, An Dương, Hải Phòng, nhận in phong bì, kẹp file cho cơ quan và công ty, thiệp cưới, nhãn vở cho học sinh, in và photo tài liệu, đóng quyển. Gửi mẫu qua Zalo, tiệm dàn chữ rồi gửi lại bản xem trước.',
  image: '/anh/phong-bi-in-theo-mau-co-quan.webp',
  imageAlt: 'Phong bì trắng in tên cơ quan màu xanh dương đặt trên bàn gỗ cạnh cây bút',
  baiViet: ['in-decal-an-duong', 'gui-file-in-bat-khong-vo-hinh', 'mau-ho-so-nang-luc-cong-ty-hai-phong'],
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Tiệm nhận in những gì',
      items: [
        { ten: 'In phong bì', moTa: 'Phong bì in tên cơ quan, công ty, tên và chức danh người gửi. In một màu hoặc in màu, làm lại đúng mẫu đang dùng.' },
        { ten: 'In kẹp file, bìa hồ sơ', moTa: 'Kẹp file A4, A5 một tai cài, giấy bìa dày cán mờ, in logo và tên đơn vị. Dùng cho hội nghị, đại hội, hồ sơ gửi khách.' },
        { ten: 'In thiệp cưới', moTa: 'Gửi tên cô dâu chú rể, ngày giờ, nơi đãi tiệc. Tiệm dàn chữ lên mẫu thiệp, gửi ảnh cho hai bên gia đình soát.' },
        { ten: 'In nhãn vở', moTa: 'Nhãn vở in sẵn tên, lớp, trường cho từng bé. Gửi danh sách cả lớp, tiệm in mỗi bé một tờ nhãn.' },
        { ten: 'In, photo tài liệu, đóng quyển', moTa: 'In từ tệp hoặc photo từ bản giấy, một mặt hay hai mặt, đen trắng hay màu. Đóng gáy, thêm bìa và tờ bóng kính.' },
        { ten: 'Giấy mời, giấy khen, thẻ đeo, biển tên để bàn', moTa: 'In theo mẫu của đơn vị, điền sẵn tên từng người từ danh sách anh chị gửi.' },
        { ten: 'Tem nhãn dán sản phẩm', moTa: 'Tem dán hộp, dán chai, tem cắt theo đường viền. Xem thêm ở bài [in decal tại An Dương](/in-decal-an-duong).' },
        { ten: 'Thực đơn tiệc, phiếu, biểu mẫu', moTa: 'Thực đơn đặt bàn tiệc, phiếu thu, phiếu giao hàng, biểu mẫu dùng hằng ngày của cửa hàng.' },
      ],
    },
    { kind: 'anh', title: 'Phong bì, kẹp file tiệm đã in và hình minh họa các món khác', photos: ANH_IN_GIAY },
    {
      kind: 'bang',
      title: 'Khổ phong bì, kẹp file tiệm hay in',
      intro: 'Đây là khổ lấy từ sổ việc của tiệm. Cần khổ khác thì nhắn số đo, tiệm xem làm được không rồi trả lời.',
      table: {
        head: ['Món', 'Khổ hay làm', 'Hay dùng để'],
        rows: [
          ['Phong bì nhỏ', '19 × 11 cm', 'Thư mời, công văn gấp ba, phong bì viếng'],
          ['Phong bì dài', '22 × 12 cm', 'Giấy A4 gấp ba, thư của cơ quan'],
          ['Phong bì A5', '17 × 23 cm', 'Giấy A4 gấp đôi, tài liệu mỏng'],
          ['Kẹp file A4', 'Đựng vừa tờ A4, một tai cài', 'Tài liệu hội nghị, hồ sơ gửi khách'],
          ['Kẹp file A5', 'Đựng vừa tờ A5, một tai cài', 'Giấy mời, chương trình, thẻ đại biểu'],
        ],
      },
      ghiChu: 'Phong bì in màu cả mặt và kẹp file làm lâu hơn phong bì in một màu. Số lượng ít vẫn nhận, nhưng nên đặt sớm trước ngày cần.',
    },
    {
      kind: 'bang',
      title: 'Đặt món nào thì gửi gì',
      table: {
        head: ['Món in', 'Cần gửi', 'Soát kỹ trước khi in'],
        rows: [
          ['Phong bì', 'Ảnh phong bì đang dùng hoặc tên đơn vị, địa chỉ, số điện thoại, logo', 'Tên đơn vị, địa chỉ mới sau sáp nhập, số điện thoại'],
          ['Kẹp file', 'Logo gốc, tên đơn vị, tên sự kiện nếu có, số lượng', 'Năm, tên sự kiện, màu nền'],
          ['Thiệp cưới', 'Tên hai bên gia đình, cô dâu chú rể, ngày giờ, nơi đãi tiệc, mẫu thiệp ưng ý', 'Ngày dương và ngày âm, thứ trong tuần, giờ, họ tên đệm'],
          ['Nhãn vở', 'Danh sách tên, lớp, trường, năm học, gõ thành chữ', 'Dấu của tên, tên lớp'],
          ['Tài liệu', 'Tệp PDF hoặc bản giấy, số bộ, một mặt hay hai mặt, có đóng quyển không', 'Thứ tự trang, trang nào in màu'],
        ],
      },
      ghiChu: 'Danh sách tên nên gõ thành chữ rồi gửi. Chụp ảnh tờ viết tay thì dễ đọc nhầm dấu.',
    },
    {
      kind: 'chu',
      title: 'In thiệp cưới: soát kỹ trước khi chốt',
      paragraphs: [
        'Thiệp cưới sai một chữ là phải in lại cả tập. Tiệm dàn chữ lên mẫu anh chị chọn rồi gửi ảnh, hai bên gia đình cùng xem rồi mới chốt.',
        'Chỗ hay sai nhất là ngày dương không khớp ngày âm, thứ trong tuần lệch với ngày, và họ tên đệm của bố mẹ hai bên. Nhà trai, nhà gái thường in hai bản khác nhau ở phần tên và nơi đãi tiệc, nhớ gửi đủ cả hai.',
        'Đặt thiệp nên tính dư vài tấm so với danh sách khách, viết hỏng còn có tấm thay.',
      ],
      image: { src: '/anh/minh-hoa-thiep-cuoi-do-nhu-vang.webp', alt: 'Ảnh minh họa: thiệp cưới đỏ đô họa tiết hoa sen nhũ vàng, ruột thiệp màu kem để trống', caption: 'Ảnh minh họa. Mẫu thiệp thật tiệm gửi qua Zalo khi anh chị hỏi.' },
    },
    {
      kind: 'chu',
      title: 'In nhãn vở cho cả lớp',
      paragraphs: [
        'Nhãn vở in sẵn tên, lớp, trường, năm học. Mỗi bé một tờ nhiều nhãn, về bóc ra dán lên vở, lên sách, lên hộp bút.',
        'Cô giáo hoặc ban phụ huynh gửi danh sách cả lớp, gõ thành chữ trong Zalo hoặc tệp Excel. Tên có dấu hỏi, dấu ngã thì soát lại trên bản xem trước, vì đây là chỗ hay nhầm nhất.',
        'Muốn cả lớp cùng một kiểu nhãn hay mỗi bé chọn một hình thì nói từ đầu để tiệm dàn một lượt.',
      ],
      image: { src: '/anh/minh-hoa-nhan-vo-hoc-sinh.webp', alt: 'Ảnh minh họa: tờ nhãn vở mười ô có hình con vật và ba cuốn vở đã dán nhãn', caption: 'Ảnh minh họa: mỗi bé một tờ nhãn, bóc ra là dán' },
    },
    {
      kind: 'chu',
      title: 'In, photo tài liệu và đóng quyển',
      paragraphs: [
        'Gửi tệp PDF thì trang nào ra trang nấy. Tệp Word mở trên máy khác có thể nhảy trang, nên tiệm soát lại số trang với anh chị trước khi in.',
        'Nói rõ bốn thứ: mấy bộ, một mặt hay hai mặt, trang nào in màu, có đóng quyển không. Tài liệu hội nghị, hồ sơ nộp cơ quan thì thêm bìa và tờ bóng kính cho sạch.',
        'Bản giấy mang tới tiệm photo thì tháo ghim trước, tờ nhàu để riêng. In hai mặt mà mặt sau bị lộn đầu thì xem bài [in hai mặt bị ngược](/in-2-mat-bi-nguoc).',
      ],
      image: { src: '/anh/minh-hoa-phong-bi-kep-file-tai-lieu.webp', alt: 'Ảnh minh họa: tập tài liệu gáy lò xo, tập dán gáy, kẹp file và phong bì trên bàn gỗ', caption: 'Ảnh minh họa: tài liệu đóng quyển đi cùng kẹp file, phong bì' },
    },
    {
      kind: 'buoc',
      title: 'Đặt in thế nào',
      steps: [
        { title: 'Gửi mẫu và số lượng', text: 'Nhắn Zalo hoặc mang mẫu tới tiệm. Nói luôn ngày cần lấy.' },
        { title: 'Xem bản dàn chữ', text: 'Tiệm gửi ảnh bản xem trước. Anh chị soát từng chữ, từng con số.' },
        { title: 'Chốt rồi in', text: 'Anh chị nhắn chốt thì tiệm mới in. In rồi là không sửa chữ được nữa.' },
        { title: 'Nhận hàng', text: 'Món lẻ ghé tiệm lấy. Đơn của cơ quan, đơn nhiều thì hẹn lịch giao.' },
      ],
      mau: {
        dan: 'Chép tin này, điền vào chỗ trong ngoặc rồi gửi Zalo cho tiệm:',
        tin: 'Tiệm ơi, mình cần in [phong bì / kẹp file / thiệp cưới / nhãn vở / tài liệu], số lượng [bao nhiêu], cần lấy ngày [ngày]. Mình gửi kèm mẫu và nội dung chữ ở tin sau.',
      },
    },
  ],
  faqs: [
    { question: 'In ít có nhận không?', answer: 'Có. Vài chục phong bì, một tập nhãn vở, một bộ tài liệu vẫn nhận. Món lẻ anh chị ghé tiệm lấy.' },
    { question: 'Không có tệp thiết kế thì làm sao?', answer: 'Gửi ảnh mẫu đang dùng hoặc mẫu anh chị ưng, kèm nội dung chữ. Tiệm dựng lại rồi gửi bản xem trước.' },
    { question: 'In thiệp cưới cần soát những gì?', answer: 'Soát họ tên đệm, ngày dương đi với ngày âm, thứ trong tuần, giờ và địa chỉ đãi tiệc. Nên đưa cả hai bên gia đình cùng xem trước khi chốt.' },
    { question: 'Nhãn vở in được tên từng bé không?', answer: 'Được. Gửi danh sách tên, lớp, trường. Mỗi bé một tờ nhãn in sẵn, về chỉ việc bóc dán.' },
    { question: 'Gửi tệp tài liệu qua Zalo có in được không?', answer: 'Được. Tệp PDF giữ đúng trang nhất. Tệp Word thì nói rõ khổ giấy và in một mặt hay hai mặt để tiệm soát lại trang trước khi in.' },
    { question: 'Cơ quan, trường học có lấy được hóa đơn không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
    { question: 'Tiệm ở đâu, mở cửa giờ nào?', answer: 'Tiệm ở 296 Đặng Cương, An Dương, Hải Phòng, chỗ chợ Đặng Cương. Giờ mở cửa xem ở trang [liên hệ](/lien-he).' },
  ],
  band: { title: 'Cần in phong bì, kẹp file, thiệp cưới hay nhãn vở?', text: 'Gửi mẫu và số lượng qua Zalo 0966.228.133.' },
};
