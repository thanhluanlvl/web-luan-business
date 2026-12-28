import { ANH_DUYET_BAT, ANH_IN_BAT } from '../anhViec.js';

/*
 * In bạt quảng cáo tại Hải Phòng. Không ghi giá, không hứa giao miễn phí hay giờ xong:
 * đơn lẻ nhận tại tiệm, đơn lớn hoặc cần lắp thì thỏa thuận giao và thi công.
 * Khổ trong bảng là khổ gặp nhiều trong sổ việc của tiệm.
 */
export default {
  slug: 'in-bat-hai-phong',
  updated: '2026-12-27',
  crumb: 'In bạt quảng cáo',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'In bạt quảng cáo tại Hải Phòng',
  tomTat: 'Băng rôn treo cổng, băng rôn khai trương, phông hội nghị, pano, hộp bạt, gian hàng lễ hội. Lên maket, duyệt, in rồi lắp.',
  metaTitle: 'In bạt quảng cáo tại Hải Phòng: phông, băng rôn, pano',
  metaDescription: 'In bạt quảng cáo tại Hải Phòng: băng rôn cổng, phông hội nghị, pano khung sắt, hộp bạt, gian hàng lễ hội. Lên maket, phối cảnh 3D, duyệt rồi mới in và lắp.',
  title: 'In bạt quảng cáo tại Hải\u00a0Phòng',
  lead: 'Tiệm in bạt quảng cáo ở 296 Đặng Cương, An Dương, nhận làm khắp Hải Phòng: băng rôn, phông hội nghị, pano, hộp bạt, gian hàng lễ hội. Gửi nội dung và ảnh chỗ treo qua Zalo, duyệt mẫu rồi tiệm mới in.',
  image: '/anh/bang-ron-cong-nha-van-hoa.webp',
  imageAlt: 'Băng rôn nền đỏ chữ vàng căng khung trên cổng nhà văn hóa, hàng cờ hội trên nền trời xanh',
  imagePosition: '40% 50%',
  baiViet: ['trang-tri-tet-cong-ty-co-quan', 'backdrop-tat-nien-cong-ty', 'phong-mung-tho', 'bang-ron-treo-cong-kho-bao-nhieu', 'gui-file-in-bat-khong-vo-hinh', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet', 'in-bat-thi-cong-quang-cao-hai-phong', 'dat-in-bat-tai-hai-phong-qua-zalo'],
  soBai: 9,
  blocks: [
    { kind: 'anh', title: 'Bạt tiệm đã làm', photos: ANH_IN_BAT },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Tiệm in bạt những loại nào',
      items: [
        { ten: 'Băng rôn treo cổng, hàng rào', moTa: 'Chào mừng, chúc Tết, ngày lễ, khai trương, tuyển sinh. Đóng khoen buộc dây hoặc căng khung sắt cho phẳng.', to: '/bang-ron-treo-cong-kho-bao-nhieu' },
        { ten: 'Phông hội nghị, sân khấu, backdrop', moTa: 'Phông bạt nền đỏ chữ vàng cho hội nghị, đại hội. Backdrop chụp ảnh, phông văn nghệ, tổng kết dàn theo đúng khổ hội trường.', to: '/phong-hoi-nghi-chon-kho-dan-chu' },
        { ten: 'Pano, hộp bạt bốn mặt', moTa: 'Pano khung sắt đặt cổng, sân trường. Hộp bạt bốn mặt đặt góc sân, góc vỉa hè, đi hướng nào cũng đọc được. Đặt trên vỉa hè thì hỏi phường trước.', to: '/thi-cong-bat-decal-hop-tuyen-truyen-an-duong' },
        { ten: 'Gian hàng, nhà bạt lễ hội', moTa: 'Băng tên, phông hậu, bạt cột cho cả dãy gian hàng. Dựng phối cảnh 3D cho ban tổ chức duyệt trước.', to: '/bo-bat-gian-hang-le-hoi' },
        { ten: 'Biển bạt mặt tiền, bạt tuyển dụng', moTa: 'Bạt căng khung cho cửa hàng, bạt dọc tuyển công nhân, tuyển lái xe treo tường nhà máy.' },
        { ten: 'Decal, standee', moTa: 'Decal kính, decal xe, tem nhãn, standee đứng cửa. Xem thêm ở trang [làm biển quảng cáo, decal, in ấn](/dich-vu-in-an-quang-cao-an-duong).' },
      ],
    },
    {
      kind: 'bang',
      title: 'Khổ bạt hay làm',
      intro: 'Lấy từ sổ việc của tiệm. Chưa biết nên làm khổ nào thì dựa vào đây rồi đo lại chỗ treo thật.',
      table: {
        head: ['Món', 'Khổ gặp nhiều', 'Đo thế nào'],
        rows: [
          ['Băng rôn cổng', 'Dài 5 đến 6 m, cao 0,6 đến 0,85 m', 'Đo giữa hai mép trong của trụ, gửi nguyên số đó'],
          ['Phông phòng họp', '2,5 × 1,2 m đến 3 × 1,8 m', 'Đo bề ngang tường hoặc khung có sẵn'],
          ['Phông hội trường vừa, backdrop', '4 × 3 m, 4,3 × 3,4 m, 4,8 × 2,5 m', 'Đo bề ngang bục hoặc khung, rồi từ nền lên tới trần. Cả hai cạnh trên 3,2 m thì phải nối'],
          ['Phông hội trường lớn, sân khấu', '6 × 3 m, 7 × 3 m, 9 × 3 m', 'Đo bề ngang sân khấu và chiều cao tới xà treo. Có một cạnh từ 3,2 m trở xuống thì in liền một tấm'],
          ['Dải dọc ốp hai trụ cổng', '0,55 × 2,1 m, 0,7 × 2,7 m', 'Đo bề rộng mặt trụ, chừa mỗi bên vài phân'],
          ['Pano gắn tường rào', 'Chừng 2,35 × 1,8 m', 'Đo khoảng giữa hai trụ rào'],
          ['Cờ phướn dọc đường', '0,6 × 1,6 m, 0,6 × 2,5 m, 0,7 × 2,3 m', 'Báo cỡ ống để may túi luồn cho vừa'],
          ['Hộp bạt bốn mặt', 'Mỗi mặt khoảng 1 × 1,8 m', 'Đo khung hộp, bạt rộng hơn khung vài phân để che mép sắt'],
          ['Standee', '0,8 × 1,6 m, 0,8 × 1,8 m', 'Đo chân standee đang có'],
          ['Băng tên gian hàng', '3 × 0,8 m, 5 × 0,8 m', 'Theo bề ngang khung nhà bạt'],
        ],
      },
    },
    {
      kind: 'bang',
      title: 'Treo ở đâu thì chọn loại bạt nào',
      intro: 'Nhìn mặt lưng là phân biệt được: lưng trắng là bạt Hiflex thường, lưng xám là bạt đế ghi. Nói trước chỗ treo và định để bao lâu, tiệm chọn loại cho hợp.',
      table: {
        head: ['Chỗ treo', 'Nên dùng', 'Vì sao'],
        rows: [
          ['Cổng, hàng rào, treo theo dịp', 'Bạt Hiflex thường', 'Treo ít ngày rồi hạ xuống, loại này là đủ'],
          ['Hội trường, phòng họp', 'Bạt Hiflex thường', 'Không phơi nắng mưa, tấm phẳng và đúng khổ là được'],
          ['Mặt tiền, pano, tấm lớn căng khung sắt', 'Bạt đế ghi', 'Lưng xám cản sáng, nắng rọi từ phía sau đỡ lộ khung'],
          ['Mặt hộp đèn', 'Bạt xuyên sáng', 'Đèn bên trong tỏa đều ra mặt. Gửi ảnh hộp và khổ mặt để tiệm báo cách làm'],
        ],
      },
      ghiChu: 'Bạt dày bao nhiêu, bạt 2 da là gì, nhìn tấm in thế nào là đạt thì đọc bài [các loại bạt in quảng cáo](/in-bat-chat-luong-cao-an-duong).',
    },
    {
      kind: 'bang',
      title: 'Treo kiểu nào thì làm mép kiểu đó',
      intro: 'Báo cách treo trước khi in, vì mỗi kiểu chừa mép một khác.',
      table: {
        head: ['Kiểu làm', 'Hợp khi', 'Cần báo trước'],
        rows: [
          ['Gập mép, đóng khoen, buộc dây', 'Băng rôn cổng, hàng rào, treo ngắn ngày', 'Chỗ buộc dây hai bên, có chỗ buộc cho cả cạnh trên và cạnh dưới không'],
          ['May túi luồn ống', 'Phông sân khấu, phướn, cờ', 'Ống to bao nhiêu, luồn cạnh nào'],
          ['Bắn lên khung có sẵn', 'Thay mặt biển cũ, phông đã có khung', 'Khổ khung thật, đo từng cạnh'],
          ['Hàn khung mới rồi căng', 'Pano, mặt tiền, băng rôn cổng muốn phẳng', 'Bắt tường hay đứng chân, một hay hai mặt'],
        ],
      },
      ghiChu: 'Chưa rõ nên chọn kiểu nào, đọc bài [đóng khoen, luồn ống hay căng khung](/dong-khoen-luon-ong-hay-cang-khung).',
    },
    {
      kind: 'buoc',
      title: 'Từ ảnh chụp chỗ treo tới lúc lắp',
      steps: [
        { title: 'Gửi ảnh và nội dung', text: 'Ảnh chỗ treo chụp thẳng và chụp chéo, số đo ghi nguyên, chữ gõ có dấu, logo gốc, ngày cần dùng.' },
        { title: 'Lên maket đúng khổ', text: 'Dàn chữ theo khổ thật. Nhà bạt, cổng, pano lớn thì dựng thêm phối cảnh 3D, có người đứng cạnh cho biết to nhỏ.' },
        { title: 'Duyệt', text: 'Đọc lại tên đơn vị, ngày tháng, số năm kỷ niệm, chức danh. Sửa trên máy dễ hơn sửa trên bạt.' },
        { title: 'In và làm mép', text: 'Cả bộ in cùng đợt cho đều màu, rồi gập mép, đóng khoen hoặc căng khung.' },
        { title: 'Nhận hoặc lắp', text: 'Đơn lẻ nhận tại 296 Đặng Cương. Đơn lớn, cần lắp thì hẹn lịch giao và thi công tận nơi.' },
      ],
    },
    {
      kind: 'anh',
      title: 'Xem trước trên ảnh chụp, sửa xong mới in',
      intro: 'Tiệm ghép mẫu lên ảnh chụp chỗ treo để anh chị thấy to nhỏ, chữ đọc được chưa, rồi mới in.',
      photos: ANH_DUYET_BAT,
    },
  ],
  faqs: [
    { question: 'Ở phường, xã khác của Hải Phòng có đặt in bạt được không?', answer: 'Được. Anh chị gửi nội dung và kích thước qua Zalo 0966.228.133, duyệt mẫu qua ảnh. Đơn lẻ nhận tại tiệm ở An Dương. Đơn lớn hoặc cần lắp thì thỏa thuận giao, thi công tận nơi.' },
    { question: 'Băng rôn treo cổng nên làm khổ bao nhiêu?', answer: 'Hay gặp nhất là dài 5 đến 6 m, cao 0,6 đến 0,85 m. Đo khoảng trống giữa hai mép trong của trụ rồi gửi nguyên số đó, tiệm tính phần chừa cho dây buộc. Cách đo từng loại cổng có ở bài [kích thước băng rôn treo cổng](/bang-ron-treo-cong-kho-bao-nhieu).' },
    { question: 'Giá in bạt tính thế nào?', answer: 'Tính theo mét vuông: ngang nhân cao, rồi nhân số tấm. Băng rôn 5 × 0,6 m là 3 m², phông 3 × 1,8 m là 5,4 m². Chỉ in, in kèm căng khung hay làm pano khung sắt có giá khác nhau, số lượng nhiều có giá riêng. Cách đọc một báo giá có ở bài [giá in bạt tính theo gì](/in-bat-gia-re-an-duong).' },
    { question: 'In một tấm có nhận không?', answer: 'Có. Gửi khổ và nội dung, duyệt mẫu qua Zalo rồi ghé 296 Đặng Cương lấy. Cần mấy tấm cho cùng một dịp thì gửi chung một tin, in cùng đợt cho đều màu.' },
    { question: 'Bạt treo ngoài trời dùng được bao lâu?', answer: 'Còn tùy hướng nắng, mưa gió, loại bạt và cách căng, nên tiệm không hứa một con số. Bạt rách sớm thường do buộc lỏng, gió đập mãi rồi toạc từ lỗ khoen. Nói trước định treo mấy ngày hay để lâu, tiệm chọn loại bạt và cách làm mép cho hợp.' },
    { question: 'Chưa có tệp thiết kế thì có in được không?', answer: 'Được. Gõ nội dung có dấu, gửi logo và ảnh mẫu năm trước nếu còn. Tiệm dàn mẫu đúng khổ rồi gửi duyệt. Mẫu cầu kỳ hoặc cần nhiều phương án thì tiệm báo trước có tính thêm công thiết kế hay không.' },
    { question: 'In bạt bao lâu thì xong?', answer: 'Tùy số lượng và có khung, có lắp hay không. Nhắn ngày cần dùng ngay từ đầu, tiệm xếp lịch và báo lại có kịp không.' },
    { question: 'Treo băng rôn quảng cáo có phải xin phép không?', answer: 'Băng rôn quảng cáo thì trước khi treo phải gửi hồ sơ thông báo tới Sở Văn hóa, Thể thao và Du lịch, mỗi đợt treo có thời hạn. Chưa rõ trường hợp của mình thì hỏi Sở hoặc phường trước khi in. Đọc thêm bài [treo băng rôn, biển quảng cáo ở Hải Phòng cần biết](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet).' },
    { question: 'Có hóa đơn cho cơ quan, trường học không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Cần băng rôn, phông hay pano?', text: 'Gửi khổ và ảnh chỗ treo qua Zalo 0966.228.133, tiệm lên mẫu và báo chi phí trước khi in.' },
};
