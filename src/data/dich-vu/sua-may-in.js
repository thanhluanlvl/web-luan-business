import { ANH_MAY_IN } from '../anhViec.js';
import { VUNG_AN_DUONG } from './chung.js';

/*
 * Sửa máy in tại An Dương. Chỉ nhận trong bốn phường An Dương, An Hải, An Phong, Hồng An.
 * Không ghi giá, không hứa giờ tới, không ghi thời hạn bảo hành khi chủ tiệm chưa chốt.
 */
export default {
  slug: 'sua-may-in-an-duong',
  updated: '2026-12-27',
  crumb: 'Sửa máy in',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'Sửa máy in tại An Dương, Hải Phòng',
  tomTat: 'Không nhận lệnh, kẹt giấy, kéo nhiều tờ, in mờ, sọc đen, báo lỗi. Sửa tận nơi hoặc nhận máy tại tiệm.',
  metaTitle: 'Sửa máy in tại An Dương, Hải Phòng, tới tận nơi',
  metaDescription: 'Sửa máy in tại An Dương, An Hải, An Phong, Hồng An: kẹt giấy, in mờ, không nhận lệnh, kéo nhiều tờ. Kiểm tra, báo chi phí trước rồi mới sửa. Gọi 0966.228.133.',
  title: 'Sửa máy in tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm sửa máy in trong bốn phường An Dương, An Hải, An Phong, Hồng An. Máy kẹt giấy, in mờ, báo đèn đỏ, mất mạng: gửi mã máy và ảnh trang in lỗi qua Zalo. Tiệm xem trước, báo hướng xử lý, rồi tới tận nơi hoặc nhận máy tại 296 Đặng Cương.',
  image: '/anh/canon-lbp2900-mo-nap.webp',
  imageAlt: 'Máy in Canon LBP2900 mở nắp trên, thấy hộp mực bên trong, khay trước có sẵn giấy',
  imagePosition: 'center 40%',
  baiViet: ['may-in-khong-nhan-lenh-in', 'may-in-keo-nhieu-giay', 'may-in-bao-het-giay', 'may-in-bi-ket-giay-an-duong', 'may-in-bi-mo-soc-lem-muc', 'loi-may-in-chia-se-windows-11'],
  soBai: 7,
  blocks: [
    {
      kind: 'viec',
      title: 'Máy đang bị gì',
      intro: 'Bấm vào đúng bệnh để tự thử vài bước an toàn trước. Thử không được thì gửi ảnh cho tiệm. Bản in nhạt dần đều cả trang thì xem [đổ mực máy in tại An Dương](/do-muc-may-in-an-duong).',
      items: [
        { ten: 'Bấm in mà máy không in', moTa: 'Lệnh nằm chờ, máy tính báo Offline (không thấy máy in), hoặc lệnh chạy nhầm sang máy khác.', to: '/may-in-khong-nhan-lenh-in' },
        { ten: 'Kẹt giấy, báo Paper Jam', moTa: 'Giấy mắc ở khay, ở lô sấy (chỗ ép nóng cho mực bám giấy) hay ở khay in hai mặt. Có khi hết giấy kẹt rồi máy vẫn báo.', to: '/may-in-bi-ket-giay-an-duong' },
        { ten: 'Kéo cả tập giấy, hoặc không kéo tờ nào', moTa: 'Hai bệnh khác nhau, hai chỗ mòn khác nhau. Thay nhầm thì không hết.', to: '/may-in-keo-nhieu-giay' },
        { ten: 'In mờ, sọc đen, lem mực', moTa: 'Nhìn vết trên tờ giấy đoán được hỏng ở mực, trống (ống nhận hình), gạt (lưỡi vét mực thừa) hay lô sấy.', to: '/may-in-bi-mo-soc-lem-muc' },
        { ten: 'Khay còn giấy mà máy báo hết', moTa: 'Thường do lệnh in đòi khổ khác hoặc khay khác, máy không hỏng.', to: '/may-in-bao-het-giay' },
        { ten: 'Máy in dùng chung báo lỗi 0709, 011b', moTa: 'Hôm qua in được, hôm nay máy con báo lỗi sau khi Windows cập nhật.', to: '/loi-may-in-chia-se-windows-11' },
        { ten: 'Vừa đổ mực vẫn báo hết mực', moTa: 'Máy đếm số trang, không đo mực thật. Có đời bấm vài nút đặt lại bộ đếm, có đời phải thay chip.', to: '/may-in-brother-bao-replace-toner' },
        { ten: 'Máy mới mua, hoặc vừa cài lại Windows, chưa in được', moTa: 'Tiệm nhận cài máy in, nối máy in vào mạng cho cả phòng in chung. Cài đúng driver (phần mềm để máy tính ra lệnh cho máy in) theo đời máy, in thử từ từng máy tính rồi mới giao.' },
        { ten: 'Máy photocopy báo mã SC, scan không về máy', moTa: 'Có trang riêng cho máy photocopy, kèm phép thử để khoanh chỗ hỏng.', to: '/sua-may-photocopy-an-duong' },
      ],
    },
    {
      kind: 'bang',
      title: 'Nhìn tờ in đoán bệnh',
      intro: 'Chụp tờ in lỗi đặt trên bàn sáng, gửi kèm ảnh tem máy. Nhìn vết là thợ biết nên mang gì theo.',
      table: {
        head: ['Vết trên giấy', 'Thường do', 'Thử trước'],
        rows: [
          ['Nhạt đều cả trang', 'Sắp hết mực, hoặc đang bật chế độ tiết kiệm mực', 'Tắt tiết kiệm mực, lấy hộp mực ra lắc nhẹ, in lại'],
          ['Dải trắng hoặc nhạt chạy dọc', 'Mực sắp hết hoặc dồn một bên', 'Lấy hộp ra lắc nhẹ, soi mẩu giấy vụn trong khoang đặt hộp mực'],
          ['Sọc đen mảnh chạy dọc', 'Gạt mực mòn, trống xước', 'Đừng đổ thêm mực vội, gửi ảnh tờ in'],
          ['Chấm hoặc vệt lặp lại cách đều', 'Trống hay trục bị vết, cứ quay một vòng lại in một dấu', 'Đo khoảng cách hai dấu rồi nhắn tiệm'],
          ['Đen dọc hai mép giấy', 'Cụm trống bẩn', 'Máy Brother: tắt máy, chờ nguội, rút cụm trống ra, kéo lẫy xanh lá qua lại vài lần rồi đưa về chỗ cũ'],
          ['Nền giấy xám, lấm tấm mực', 'Để đậm quá, hoặc gạt và trống đã mòn', 'Giảm độ đậm, đổi giấy mới bóc, in lại'],
          ['Đen kịt cả trang', 'Hộp mực lắp chưa khớp, hoặc trống hỏng', 'Rút hộp ra lắp lại. Vẫn đen thì ngừng in cho khỏi bẩn lô sấy'],
          ['Vuốt tay là lem', 'Lô sấy chưa đủ nóng, giấy ẩm, chọn sai loại giấy', 'Dùng giấy mới bóc, in giấy dày thì chọn đúng loại trong lệnh in'],
          ['Trắng cả trang', 'Hộp mực mới chưa rút niêm, hộp lắp chưa khớp', 'Lấy hộp ra xem đã rút niêm chưa, lắp lại cho hết cữ'],
        ],
      },
      ghiChu: 'Tắt máy, chờ nguội rồi mới lấy hộp mực hay cụm trống ra. Có mùi khét, có khói, dây điện nóng thì rút điện ngay, đừng thử thêm.',
    },
    { kind: 'anh', title: 'Bên trong những máy tiệm gặp', photos: ANH_MAY_IN },
    {
      kind: 'bang',
      title: 'Đời máy hay gặp ở An Dương',
      table: {
        head: ['Hãng', 'Đời hay gặp', 'Bệnh hay gặp'],
        rows: [
          ['Canon', 'LBP2900, LBP6030, dòng LBP24x', 'Cuốn cả tập giấy, Windows mới không nhận máy, máy đòi khổ giấy khác'],
          ['Brother', 'HL-L2321D, DCP-L2520D, DCP-B7535DW', 'Báo Replace Toner dù vừa đổ mực, kẹt ở khay in hai mặt, đen mép'],
          ['HP', 'M402, M404, M406, LaserJet 1010, 1020', 'Kẹt giấy báo mã 13, đòi khổ giấy khác, báo sắp hết mực'],
          ['Ricoh', 'SP 230, máy photocopy dòng MP', 'Báo Replace Toner, kẹt giấy, mã SC, scan không về máy tính'],
        ],
      },
      ghiChu: 'Máy khác hãng, khác đời cứ gửi ảnh tem máy, tiệm trả lời có nhận được không.',
    },
    {
      kind: 'buoc',
      title: 'Sửa máy in trong bốn bước',
      steps: [
        { title: 'Gửi ba tấm ảnh', text: 'Ảnh tem máy, ảnh màn hình hoặc đèn đang báo, ảnh tờ in lỗi. Nhắn thêm địa chỉ.' },
        { title: 'Thử tại chỗ', text: 'Thợ nhắn cách thử vài bước an toàn. Lỗi cài đặt, lỗi mạng có khi xử lý từ xa được.' },
        { title: 'Tới nơi hoặc nhận máy', text: 'Lỗi trong máy thì thợ tới. Phải thay linh kiện thì báo trước, anh chị đồng ý mới thay.' },
        { title: 'In thử rồi mới bàn giao', text: 'In vài tờ của chính anh chị, xem nét chữ và đường giấy. Chỉ luôn cách giữ máy cho đỡ hỏng lại.' },
      ],
    },
    {
      kind: 'chu',
      title: 'Nên sửa hay mua máy khác',
      paragraphs: [
        'Máy laser đời cũ mà khung còn tốt, linh kiện dễ tìm thì sửa vẫn đáng. Canon LBP2900 là một ví dụ: thay bánh kéo giấy, đệm tách giấy, trống là chạy tiếp.',
        'Nên tính chuyện đổi máy khi một lúc hỏng mấy chỗ, linh kiện khó tìm, hoặc lượng in đã vượt xa sức máy. Văn phòng in đều mỗi tháng có thể nghĩ tới [thuê máy photocopy](/cho-thue-may-photocopy-an-duong) để có người trông.',
        'Còn lưỡng lự thì gửi ảnh tem máy và nói mỗi tháng in chừng bao nhiêu, tiệm nói thật nên giữ hay nên đổi.',
      ],
      image: { src: '/anh/may-in-hp-laserjet.webp', alt: 'Mặt trước máy in HP LaserJet P2035 với tem tên máy', caption: 'Chụp rõ tên máy như thế này là tiệm biết đời máy.' },
    },
    { kind: 'vung', title: 'Tiệm tới những đâu', intro: 'Thợ tới tận nơi trong bốn phường này, gồm vùng An Dương cũ và Quán Toan.', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Có sửa máy in tại nhà, tại cơ quan không?', answer: 'Có, trong bốn phường An Dương, An Hải, An Phong, Hồng An. Gửi địa chỉ và ảnh máy qua Zalo 0966.228.133, tiệm xếp thợ rồi báo lại giờ tới.' },
    { question: 'Sửa máy in giá bao nhiêu?', answer: 'Tùy bệnh và đời máy. Có lỗi chỉ cần chỉnh cài đặt hoặc vệ sinh, có lỗi phải thay linh kiện. Xem máy xong tiệm báo trước, anh chị đồng ý mới làm.' },
    { question: 'Có nhận cài máy in, nối máy in vào mạng không?', answer: 'Có, trong bốn phường An Dương, An Hải, An Phong, Hồng An. Gửi ảnh tem máy in, nói máy tính dùng Windows mấy và cần in từ mấy máy. Cài cho một máy tính thì có khi làm từ xa được, nhiều phòng in chung một máy thì thợ phải tới.' },
    { question: 'Máy in báo Offline có phải bị hỏng không?', answer: 'Thường là không. Hay gặp nhất là lỏng dây, máy in rớt mạng, máy tính đổi máy in mặc định hoặc còn lệnh cũ bị kẹt. In được trang thử bằng nút trên máy thì phần máy vẫn tốt.' },
    { question: 'Máy kéo nhiều tờ giấy cùng lúc do đâu?', answer: 'Do giấy ẩm dính nhau hoặc miếng đệm tách giấy đã mòn. Còn máy không kéo được tờ nào thì thường do bánh cao su kéo giấy bị chai.' },
    { question: 'Máy in phun màu, máy in kim có sửa không?', answer: 'Tiệm gặp ít hơn máy laser, nên gửi ảnh tem máy trước để tiệm trả lời có nhận được không. Máy phun in thiếu một màu hoặc có vạch trắng nằm ngang thì thường do đầu phun khô mực. Hãng Epson dặn làm sạch đầu phun nhiều nhất ba lần, chưa đỡ thì tắt máy, để yên ít nhất 12 giờ rồi thử lại.' },
    { question: 'Mang máy ra tiệm hay chờ thợ tới?', answer: 'Máy nhỏ, đi gần thì mang ra tiệm cho nhanh. Máy to, máy nối mạng nhiều máy tính thì để thợ tới, vì còn phải thử ngay trên mạng ở đó.' },
    { question: 'Ngoài An Dương có nhận sửa không?', answer: 'Phần sửa máy, đổ mực tiệm chỉ nhận trong bốn phường An Dương, An Hải, An Phong, Hồng An. Riêng in bạt, hồ sơ năng lực và tự động hóa thì nhận khắp Hải Phòng.' },
    { question: 'Cơ quan sửa máy có hóa đơn không?', answer: 'Có. Báo tên đơn vị, mã số thuế và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Máy in đang dở chứng?', text: 'Gửi ảnh tem máy và tờ in lỗi qua Zalo 0966.228.133, hoặc gọi thẳng.' },
};
