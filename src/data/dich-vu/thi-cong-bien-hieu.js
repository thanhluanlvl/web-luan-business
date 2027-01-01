import { ANH_DUYET_BIEN } from '../anhViec.js';

/*
 * Thi công biển hiệu, biển quảng cáo tại An Dương (mở 01/01/2027, chủ tiệm dặn thêm cụm "thi công biển hiệu, biển quảng cáo An Dương").
 * Trang /dich-vu-in-an-quang-cao-an-duong giữ cụm "in bạt, in decal, làm biển"; trang này giữ cụm "thi công biển hiệu".
 * So từng loại biển viết đủ ở bài /thi-cong-bien-hieu-an-duong, ở đây chỉ nhắc rồi dẫn sang. Không ghi giá, không hứa ngày xong, không hứa xin phép hộ.
 */
const A = (ten) => `/anh/${ten}.webp`;

const ANH_BIEN_3D = [
  { src: A('phoi-canh-3d-day-pho-ba-loai-bien-ban-ngay'), wide: true, alt: 'Hình dựng 3D dãy ba nhà mặt phố ban ngày: biển bạt đỏ, biển alu xanh chữ nổi vàng, biển hộp đèn trắng xanh', caption: 'Hình dựng 3D: ba loại biển cùng khổ 4,3 × 1,1 m, xem ban ngày' },
  { src: A('phoi-canh-3d-bien-bat-khung-sat'), alt: 'Hình dựng 3D biển bạt căng khung sắt nền đỏ, hai đèn pha gắn tay đòn phía trên', caption: 'Hình dựng 3D: biển bạt căng khung sắt, đèn pha rọi từ trên' },
  { src: A('phoi-canh-3d-bien-alu-chu-noi-ban-ngay'), alt: 'Hình dựng 3D biển alu xanh đậm gắn chữ nổi màu vàng, xem ban ngày', caption: 'Hình dựng 3D: mặt alu, chữ nổi, xem ban ngày' },
  { src: A('phoi-canh-3d-day-pho-ba-loai-bien-len-den'), wide: true, alt: 'Hình dựng 3D cùng dãy phố lúc trời tối: biển bạt được đèn rọi, chữ nổi tự sáng, hộp đèn sáng cả mặt', caption: 'Hình dựng 3D: vẫn dãy phố đó lúc lên đèn' },
  { src: A('phoi-canh-3d-bien-alu-chu-noi-len-den'), alt: 'Hình dựng 3D biển alu chữ nổi lúc tối, từng chữ tự sáng trên nền xanh đậm', caption: 'Hình dựng 3D: chữ nổi lúc lên đèn, chỉ chữ sáng' },
  { src: A('phoi-canh-3d-bien-hop-den-len-den'), alt: 'Hình dựng 3D biển hộp đèn lúc tối, cả mặt biển sáng đều, có hộp vẫy hai mặt ở góc', caption: 'Hình dựng 3D: hộp đèn và hộp vẫy hai mặt lúc lên đèn' },
];

const ANH_BIEN_DA_LAM = [
  { src: A('phong-hoi-truong-tram-y-te'), wide: true, alt: 'Hội trường rèm đỏ xanh có logo ngành y tế, biển chữ vàng và bục phát biểu dán chữ', caption: 'Biển chữ và logo gắn trên rèm hội trường', position: '12% 50%' },
  { src: A('bien-chi-dan-phong'), alt: 'Biển chỉ dẫn nền xanh đậm chữ trắng có mũi tên gắn trên tường vàng', caption: 'Biển chỉ dẫn 60 × 30 cm gắn tường' },
  { src: A('chu-decal-vach-kinh-quay'), alt: 'Chữ decal đỏ cắt rời và số quầy trong vòng tròn dán trên vách kính', caption: 'Tên quầy bằng chữ cắt dán vách kính', position: '36% 50%' },
  { src: A('cong-co-dong-bat-cang-khung'), wide: true, alt: 'Cổng cơ quan treo băng rôn ngang và hai pano dọc ốp trụ, trời xanh', caption: 'Bạt căng khung trên cổng và hai pano ốp trụ' },
  { src: A('chu-noi-sang-den-bien-co-quan'), alt: 'Chụp gần biển tên cơ quan lúc tối: chữ nổi sáng đèn vàng trên nền sẫm, có viền đèn', caption: 'Chữ nổi sáng đèn trên biển tên cơ quan, chụp lúc tối' },
  { src: A('pano-bat-le-ra-quan-san-tru-so'), alt: 'Pano bạt lớn nền vàng mảng đỏ dựng ở sân trụ sở, chân pano in hình mặt đường', caption: 'Pano bạt dựng ở sân trụ sở cho một buổi lễ' },
  { src: A('bien-bat-lan-can-ban-cong-tru-so'), wide: true, alt: 'Biển bạt ngang nền đỏ chữ vàng căng trên lan can ban công tầng hai của một trụ sở', caption: 'Biển bạt căng trên lan can ban công tầng hai' },
];

export default {
  slug: 'thi-cong-bien-hieu-bien-quang-cao-an-duong',
  updated: '2027-01-01',
  crumb: 'Thi công biển hiệu',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'Thi công biển hiệu, biển quảng cáo tại An Dương, Hải Phòng',
  tomTat: 'Đo mặt tiền, lên phối cảnh, làm và lắp biển hiệu cửa hàng, biển cơ quan, hộp đèn, biển bạt khung sắt, biển chỉ dẫn.',
  metaTitle: 'Thi công biển hiệu, biển quảng cáo tại An Dương, Hải Phòng',
  metaDescription: 'Thi công biển hiệu, biển quảng cáo tại An Dương, Hải Phòng: biển bạt khung sắt, alu chữ nổi, hộp đèn, biển cơ quan. Duyệt phối cảnh trên ảnh mặt tiền rồi mới làm.',
  title: 'Thi công biển hiệu, biển quảng cáo tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm ở 296 Đặng Cương, An Dương, nhận làm và lắp biển hiệu cửa hàng, biển tên cơ quan, hộp đèn, biển bạt khung sắt, biển chỉ dẫn. Anh chị gửi ảnh mặt tiền, tiệm ghép mẫu lên đúng chỗ treo, duyệt xong đội thi công mới làm.',
  image: '/anh/phoi-canh-3d-day-pho-ba-loai-bien-ban-ngay.webp',
  imageAlt: 'Hình dựng 3D dãy ba nhà mặt phố: biển bạt khung sắt, biển alu chữ nổi và biển hộp đèn',
  imagePosition: '50% 45%',
  baiViet: ['thi-cong-bien-hieu-an-duong', 'lam-bien-quang-cao-cua-hang-an-duong', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet', 'chon-vat-lieu-in-bat-decal-ngoai-troi', 'in-decal-an-duong'],
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Biển hiệu, biển quảng cáo tiệm nhận thi công',
      items: [
        { ten: 'Biển hiệu cửa hàng', moTa: 'Biển mặt tiền cho quán ăn, nhà thuốc, tạp hóa, tiệm tóc, xưởng sửa xe. Nghề chính để to nhất, rồi tới tên và số điện thoại.', to: '/lam-bien-quang-cao-cua-hang-an-duong' },
        { ten: 'Biển bạt căng khung sắt', moTa: 'Hợp chỗ mới mở, nhà thuê, nội dung còn đổi. Sau này chỉ thay tấm bạt, khung giữ lại.' },
        { ten: 'Biển alu gắn chữ nổi', moTa: 'Mặt tấm alu phẳng, chữ nổi gắn lên trên. Gọn mặt tiền, hợp chỗ ở lâu một nơi.' },
        { ten: 'Biển hộp đèn', moTa: 'Mặt biển sáng từ bên trong, buổi tối đọc rõ. Tiệm gửi cả hình ban ngày lẫn hình lúc lên đèn để duyệt.' },
        { ten: 'Biển tên cơ quan, trường học, trạm y tế', moTa: 'Biển cổng, biển chữ trong hội trường, biển tên phòng. Chữ và màu làm theo mẫu đơn vị đang dùng.' },
        { ten: 'Biển chỉ dẫn, bảng nội quy, biển phòng ban', moTa: 'Cả bộ một kiểu chữ, một màu. Gửi danh sách tên phòng và khổ từng tấm.' },
        { ten: 'Pano, bảng quảng cáo tấm lớn', moTa: 'Pano mặt tiền trụ sở, pano khung sắt ở sân, ở tường rào. Xem thêm ở trang [in bạt quảng cáo tại Hải Phòng](/in-bat-hai-phong).' },
        { ten: 'Thay mặt biển cũ, sửa biển', moTa: 'Khung còn cứng thì chỉ thay bạt hoặc thay mặt. Gửi ảnh biển đang treo để tiệm xem trước.' },
      ],
    },
    {
      kind: 'chu',
      title: 'Ba loại biển hiệu hay làm nhất',
      paragraphs: [
        'Biển bạt khung sắt gồm tấm bạt in căng trên khung. Alu chữ nổi gồm chữ, tấm alu và khung phía sau. Hộp đèn có thêm dãy đèn LED nằm trong thân hộp, chiếu qua mặt biển.',
        'Chọn loại nào thì trả lời ba câu trước: treo bao lâu, buổi tối có cần sáng không, chữ có hay đổi không. Bài [các loại biển quảng cáo ngoài trời](/thi-cong-bien-hieu-an-duong) so kỹ từng loại, cả lúc hỏng thì sửa thế nào.',
      ],
      image: { src: '/anh/so-do-ba-loai-bien.webp', alt: 'Hình vẽ ba loại biển: bạt khung sắt, alu chữ nổi, hộp đèn, mỗi loại tách ra từng lớp', caption: 'Ba loại biển tách lớp: bạt khung sắt, alu chữ nổi, hộp đèn' },
    },
    {
      kind: 'anh',
      title: 'Cùng một dãy phố: ba loại biển ban ngày và lúc lên đèn',
      intro: 'Tiệm dựng ba loại biển cùng khổ 4,3 × 1,1 m lên một dãy phố bằng hình 3D để anh chị so trước khi chọn. Chữ trên biển là tên nghề, không phải cửa hàng có thật.',
      photos: ANH_BIEN_3D,
    },
    {
      kind: 'chu',
      title: 'Buổi tối mỗi loại biển sáng một kiểu',
      paragraphs: [
        'Biển bạt không tự sáng. Muốn tối vẫn đọc được thì gắn đèn pha trên tay đòn, rọi ngược vào mặt bạt. Đèn đặt sát quá thì mặt biển chỗ sáng chỗ tối, nên tay đòn phải vươn ra đủ xa.',
        'Chữ nổi có đèn thì chỉ chữ sáng, nền biển chìm xuống. Nhìn gọn và sang, hợp tên ngắn, ít chữ.',
        'Hộp đèn sáng đều cả mặt, chữ nhỏ cũng đọc được. Cửa hàng mở tới tối, nhà thuốc, quán ăn hay chọn loại này. Hộp vẫy hai mặt gắn vuông góc với tường để người đi dọc phố thấy từ xa.',
      ],
    },
    {
      kind: 'chu',
      title: 'Bản mặt đứng có ghi kích thước',
      paragraphs: [
        'Phối cảnh để xem đẹp hay chưa. Bản mặt đứng để xem vừa hay chưa: biển rộng bao nhiêu, cao bao nhiêu, mép dưới cách nền mấy mét, có che cửa sổ tầng trên không.',
        'Tiệm dựng mô hình theo đúng số đo mặt tiền nên hai bản ra từ cùng một mô hình, số đo trên hình tự khớp với phối cảnh. Thợ cầm bản này đi đo lại tại chỗ trước khi cắt khung.',
      ],
      image: { src: '/anh/mat-dung-3d-ba-loai-bien-co-kich-thuoc.webp', alt: 'Hình dựng 3D mặt đứng dãy ba nhà mặt phố có đường ghi kích thước: mỗi biển 4,30 × 1,10 m, mép dưới biển cách nền 3,35 m, mỗi nhà rộng 4,60 m', caption: 'Hình dựng 3D mặt đứng, kích thước ghi bằng mét. Đây là dãy phố mẫu, không phải công trình thật.' },
    },
    {
      kind: 'anh',
      title: 'Phối cảnh gửi duyệt trước khi làm',
      intro: 'Biển làm rồi mới sửa thì tốn. Tiệm ghép mẫu lên ảnh chụp đúng chỗ treo, anh chị soát chữ, soát màu, xem cả lúc lên đèn.',
      photos: ANH_DUYET_BIEN,
    },
    {
      kind: 'bang',
      title: 'Gửi gì để tiệm báo giá biển',
      intro: 'Gửi đủ bốn thứ dưới đây thì tiệm báo giá được ngay trong một lần nhắn, khỏi hỏi đi hỏi lại.',
      table: {
        head: ['Cần gửi', 'Gửi thế nào', 'Để làm gì'],
        rows: [
          ['Ảnh mặt tiền', 'Chụp thẳng từ bên kia đường, thêm một tấm chụp gần chỗ treo', 'Ghép phối cảnh, xem tường, xem dây điện'],
          ['Số đo', 'Ngang và cao của chỗ treo, tính bằng mét. Chỗ cao thì để thợ tới đo', 'Tính khổ biển, khổ khung'],
          ['Nội dung chữ', 'Gõ thành tin nhắn: nghề, tên, số điện thoại, địa chỉ', 'Khỏi sai chính tả, sai số'],
          ['Logo, mẫu đang dùng', 'Tệp gốc hoặc ảnh rõ nhất đang có', 'Làm đúng màu, đúng kiểu chữ'],
        ],
      },
      ghiChu: 'Biển ở trên cao thì đừng tự trèo đo. Báo tiệm, đội thi công tới xem và đo.',
    },
    {
      kind: 'buoc',
      title: 'Thi công một tấm biển đi qua mấy bước',
      steps: [
        { title: 'Xem chỗ treo', text: 'Xem ảnh mặt tiền, đo, xem tường bắt vít được không, dây điện chạy chỗ nào.' },
        { title: 'Lên phối cảnh', text: 'Ghép mẫu lên ảnh thật. Anh chị soát tên, số điện thoại, địa chỉ rồi chốt.' },
        { title: 'Báo giá rõ từng phần', text: 'Khung, mặt biển, chữ, đèn, công lắp ghi riêng từng dòng.' },
        { title: 'Làm và lắp', text: 'Đội thi công hẹn lịch tới lắp, thử đèn, dọn chỗ làm.' },
      ],
    },
    {
      kind: 'anh',
      title: 'Biển, chữ và bạt tiệm đã lắp',
      photos: ANH_BIEN_DA_LAM,
    },
  ],
  faqs: [
    { question: 'Tiệm thi công biển hiệu ở những đâu?', answer: 'Tiệm ở 296 Đặng Cương, An Dương, Hải Phòng. Biển quanh An Dương, An Hải, An Phong, Hồng An làm thường xuyên. Chỗ xa hơn trong Hải Phòng thì xem khoảng cách rồi hẹn lịch.' },
    { question: 'Chưa có mẫu thì có làm được không?', answer: 'Được. Gửi ảnh mặt tiền, nội dung chữ và logo nếu có. Tiệm lên mẫu, ghép vào ảnh cho anh chị xem trước.' },
    { question: 'Biển cũ còn khung, chỉ thay mặt được không?', answer: 'Được, nếu khung sắt còn cứng và mối hàn chưa gỉ. Gửi ảnh biển đang treo và nội dung mới, đội thi công xem khung rồi mới báo.' },
    { question: 'Báo giá thi công biển gồm những gì?', answer: 'Báo giá ghi rõ khung, mặt biển, chữ, đèn, vận chuyển và công lắp. Phần nào chưa gồm thì ghi ngay trong báo giá.' },
    { question: 'Lắp biển quảng cáo có phải xin phép không?', answer: 'Tùy loại biển và khổ biển. Đọc bài [treo băng rôn, biển quảng cáo ở Hải Phòng cần biết](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet) rồi hỏi phường hoặc Sở Văn hóa, Thể thao và Du lịch trước khi đặt.' },
    { question: 'Cơ quan, trường học có lấy được hóa đơn không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Cần làm biển hiệu, biển quảng cáo ở An Dương?', text: 'Gửi ảnh mặt tiền và nội dung chữ qua Zalo 0966.228.133.' },
};
