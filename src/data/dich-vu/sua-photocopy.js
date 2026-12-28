import { ANH_PHOTOCOPY } from '../anhViec.js';
import { VUNG_AN_DUONG } from './chung.js';

/*
 * Sửa máy photocopy tại An Dương. Điểm khác các trang khác: phép thử ba đường để khách tự khoanh chỗ hỏng.
 * Khách hay gõ "máy photo" hơn "photocopy": tên trang để máy photocopy, trong thân nói như khách nói.
 */
export default {
  slug: 'sua-may-photocopy-an-duong',
  updated: '2026-12-27',
  crumb: 'Sửa máy photocopy',
  linhVuc: 'sua-photocopy',
  vung: 'an-duong',
  tenDichVu: 'Sửa máy photocopy tại An Dương, Hải Phòng',
  tomTat: 'Photo mờ, sọc, kẹt giấy, báo mã SC, scan không về máy tính. Đổ mực, vệ sinh, thay linh kiện.',
  metaTitle: 'Sửa máy photocopy, đổ mực máy photo tại An Dương, Hải Phòng',
  metaDescription: 'Sửa máy photocopy tại An Dương, Hải Phòng: photo sọc, mờ, đen, kẹt giấy, báo SC, không in qua mạng. Xem máy, báo chi phí rồi mới thay. Zalo 0966.228.133.',
  title: 'Sửa máy photocopy tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm ở 296 Đặng Cương, sửa máy photo trong bốn phường An Dương, An Hải, An Phong, Hồng An: photo mờ, có sọc, kẹt giấy, báo mã SC, scan không về máy tính. Nhắn ảnh màn hình và tờ giấy vừa ra qua Zalo, tiệm xem rồi hẹn thợ tới tận nơi.',
  image: '/anh/mo-cua-suon-may-photocopy.webp',
  imageAlt: 'Cửa hông máy photocopy mở hết, thấy đường giấy, cụm sấy và các chốt gỡ giấy',
  imagePosition: 'center 45%',
  // Bài về từng bệnh đã có liên kết ở khối đầu trang, ở đây để các bài mẹo dùng
  baiViet: ['photo-can-cuoc-hai-mat-mot-to', 'cach-photo-a3-sang-a4', 'cach-dung-may-photocopy-ricoh', 've-sinh-may-photocopy', 'xem-so-dem-may-photocopy', 'thue-hay-mua-may-photocopy'],
  soBai: 6,
  blocks: [
    {
      kind: 'viec',
      title: 'Máy đang bị gì',
      intro: 'Bấm vào đúng bệnh để tự thử vài bước an toàn trước. Thử không được thì chụp màn hình với tờ giấy vừa ra, gửi cho tiệm.',
      items: [
        { ten: 'Photo có sọc, có vạch đen', moTa: 'In từ máy tính sạch mà photo có vạch thì vết bẩn nằm ở phần quét. Lau đúng chỗ rồi thử lại được ngay.', to: '/may-photocopy-bi-soc-den' },
        { ten: 'Photo mờ, nhạt, mất nét', moTa: 'Mờ chưa chắc là hết mực. Đổ mực rồi vẫn mờ thì đừng đổ thêm, phải xem tới cụm trống (ống tròn nhận hình rồi chuyển mực sang giấy).', to: '/may-photocopy-bi-mo' },
        { ten: 'Photo đen cả tờ, đen mép, nền xám', moTa: 'In thử một tờ từ máy tính. Tờ in đẹp mà tờ photo đen thì xem phần quét, hoặc nắp chưa đậy kín.', to: '/may-photocopy-bi-den' },
        { ten: 'Kẹt giấy, gỡ ra lại kẹt', moTa: 'Màn hình chấm chữ cái nào thì mở đúng chỗ đó. Trên máy Ricoh, chữ P là tờ gốc nằm ở khay nạp, không phải giấy trong máy.', to: '/may-photocopy-bao-ket-giay' },
        { ten: 'Giấy ra cong, nhăn', moTa: 'Cong thì lật mặt xấp giấy trong khay trước, nhăn thì nạp giấy vừa bóc. Vẫn vậy thì nhớ lại xem bị từ hôm nào, hôm đó có ai tháo gì.', to: '/may-photocopy-bi-nhan-giay' },
        { ten: 'Màn hình báo hết mực', moTa: 'Hết mực và hộp mực chưa vào khớp là hai màn hình khác nhau. Đọc kỹ dòng chữ rồi hãy mua mực.', to: '/may-photocopy-bao-het-muc' },
        { ten: 'Không lên nguồn, đứng ở "Please wait"', moTa: 'Màn hình tối chưa chắc là mất điện, có máy chỉ đang ngủ. Đang "Please wait" (xin chờ) thì để yên năm phút, vừa bật máy thì lâu hơn. Có đời máy không được tắt lúc này, đọc bài rồi hãy tắt.', to: '/may-photocopy-khong-len-nguon' },
        { ten: 'Báo mã SC, máy đứng im', moTa: 'Chụp cả mã lẫn hai số đuôi trước đã, rồi tắt bật đúng cách một lần. Hiện lại thì gửi ảnh cho thợ, đừng bật tắt mãi.', to: '/ricoh-bao-loi-sc' },
        { ten: 'Máy tính không in được ra máy photo', moTa: 'Có khi chỉ chọn nhầm máy in, hoặc laptop đang rút dây mạng. Xem theo thứ tự là ra.', to: '/cai-may-photocopy-in-qua-mang' },
        { ten: 'Scan không về máy tính', moTa: 'Hay vướng ở thư mục nhận, hoặc mật khẩu Windows vừa đổi mà máy photo chưa biết.', to: '/scan-ricoh-ve-may-tinh' },
      ],
    },
    {
      kind: 'bang',
      title: 'Thử ba đường, đọc ra chỗ hỏng',
      intro: 'Khách nào kêu máy photo xấu, tiệm cũng hỏi lại một câu: in từ máy tính ra có bị không? Anh chị thử đủ ba đường bằng cùng một tờ gốc rõ chữ, ghi số lên góc cho khỏi lẫn.',
      image: { src: '/anh/so-do-thu-ba-duong-may-photocopy.webp', alt: 'Hình vẽ ba đường thử trên máy photocopy: đặt tờ gốc trên mặt kính, chạy qua khay nạp phía trên, in từ máy tính', caption: 'Đường 1 đặt trên mặt kính, đường 2 chạy qua khay nạp, đường 3 in từ máy tính.' },
      table: {
        head: ['Kết quả', 'Chỗ cần xem'],
        rows: [
          ['Photo mờ hoặc đen sì, in từ máy tính vẫn đẹp', 'Phần quét. Mực và trống không có lỗi. Tờ mờ thì tăng độ đậm ("Density"), để loại bản gốc là chữ ("Text"). Tờ đen thì đậy kín nắp, giảm độ đậm. Vẫn mờ hay vẫn đen thì tắt máy, chờ đèn nguồn tắt hẳn mới rút phích, lau mặt kính bằng khăn mềm khô, cắm lại, bật lên. Tắt máy là mất chỗ vừa chỉnh, nên chỉnh lại rồi photo thử'],
          ['Đặt mặt kính thì đẹp, chạy qua khay nạp thì có sọc', 'Dải kính hẹp nằm sát mặt kính lớn đang bẩn. Tắt máy, chờ đèn nguồn tắt hẳn mới rút phích, lau bằng khăn mềm khô, đừng dùng cồn, rồi cắm lại, bật lên thử. Chỗ này ở đâu thì xem bài [máy photo bị sọc đen](/may-photocopy-bi-soc-den)'],
          ['Photo vẫn đậm, in từ máy tính thì nhạt', 'Cài đặt in trên máy tính. Tắt mục tiết kiệm mực "Toner Saving" rồi in lại'],
          ['Cả ba đường đều xấu', 'Phần in: mực, trống, gạt (lưỡi vét mực thừa), cụm sấy (chỗ ép nóng cho mực bám giấy). Để thợ xem'],
          ['Photo và in đều đẹp, scan không về máy tính', 'Máy không hỏng. Xem lại mạng, thư mục nhận, mật khẩu'],
        ],
      },
    },
    { kind: 'anh', title: 'Những chỗ hay phải mở ra', photos: ANH_PHOTOCOPY },
    {
      kind: 'chu',
      title: 'Đang cần in gấp thì làm gì trước',
      paragraphs: [
        'Chụp màn hình và chỗ giấy mắc rồi hãy động tay vào máy. Tờ giấy nằm ở đâu là manh mối để thợ biết chỗ hỏng.',
        'Chỉ một khay hay kẹt thì in tạm bằng khay khác. Trong hộp in trên máy tính bấm Printer Properties, đổi khay giấy từ Auto sang Tray 2. Khay đó phải để cùng khổ giấy.',
        'Chuyển sang máy in khác thì mở danh sách lệnh in của máy photo trên máy tính, xóa lệnh cũ đi. Lệnh còn nằm ở máy tính thì tắt máy photo cũng không mất, lúc bật lên nó in tiếp cả tập.',
        'Sắp có việc quan trọng phải in nhiều mà máy đang chập chờn thì gọi thợ trước mấy hôm, đừng đợi tới sáng hôm đó.',
      ],
      image: { src: '/anh/giay-ket-giua-con-lan.webp', alt: 'Tờ giấy trắng nhăn, mắc giữa con lăn và tấm dẫn giấy bên trong máy photocopy đang mở cửa', caption: 'Giấy mắc giữa con lăn và tấm dẫn giấy. Chụp một tấm thế này rồi hãy gỡ.' },
    },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Tiệm nhận làm những gì',
      items: [
        { ten: 'Sửa kẹt giấy, nhăn giấy', moTa: 'Lần theo đường giấy từ khay tới cụm sấy, tìm ra chỗ làm kẹt rồi mới nói phải thay gì. Bánh kéo giấy, lô ép, cụm sấy mòn thì thay.', to: '/may-photocopy-bao-ket-giay' },
        { ten: 'Đổ mực máy photocopy', moTa: 'Xem máy đang báo gì, hộp mực còn bao nhiêu, rồi mới đổ hoặc thay hộp, đúng loại của đời máy đó.', to: '/may-photocopy-bao-het-muc' },
        { ten: 'Thay cụm trống, gạt mực', moTa: 'Mực còn nhiều mà bản ra vẫn mờ, có sọc, xám nền thì xem tới đây. Còn dùng được thì không thay.', to: '/may-photocopy-bi-mo' },
        { ten: 'Xem máy không lên nguồn', moTa: 'Đi từ ổ điện, phích cắm, dây nối dài rồi mới tới bên trong máy. Máy photocopy nên cắm thẳng vào ổ tường.', to: '/may-photocopy-khong-len-nguon' },
        { ten: 'Sửa khi máy báo mã SC', moTa: 'Mã chỉ ra chỗ máy thấy bất thường, chưa chắc là chỗ hỏng. Thợ mở cụm đó ra dò tiếp rồi mới báo.', to: '/ricoh-bao-loi-sc' },
        { ten: 'Vệ sinh máy', moTa: 'Hút mực rơi, lau phần quét, làm sạch đường giấy. Phòng nào scan nhiều, máy đặt chỗ bụi thì nên làm đều.', to: '/ve-sinh-may-photocopy' },
        { ten: 'Cài in, cài scan qua mạng', moTa: 'Từng máy tính in được, scan về đúng thư mục từng người. Lưu sẵn kiểu photo cả phòng hay dùng, ai lỡ chỉnh thì nhấn Reset là về như cũ.', to: '/cai-may-photocopy-in-qua-mang' },
        { ten: 'Cho thuê máy photocopy', moTa: 'Máy quá cũ, sửa mãi vẫn hỏng thì tính chuyện thuê, máy báo lỗi có thợ tới xem.', to: '/cho-thue-may-photocopy-an-duong' },
      ],
    },
    {
      kind: 'chu',
      title: 'Đổ mực máy photo: đọc màn hình trước đã',
      paragraphs: [
        'Màn hình hiện "Add Toner" là máy đang đòi mực. Hiện "Toner Cartridge Setting Error" thì chưa phải hết mực: rút hộp ra, lắp lại cho khớp rồi xem máy còn báo không.',
        'Còn báo "Waste Toner Bottle" là hộp chứa mực thải sắp đầy hoặc đã đầy, đổ thêm mực mới không hết. Từng câu một nghĩa là gì, câu nào tự làm được, xem bài [máy photocopy báo hết mực](/may-photocopy-bao-het-muc).',
        'Cần đổ thì gửi tiệm ảnh màn hình và tên máy dán ở mặt trước, mỗi đời máy một loại mực. Đổ xong, thợ photo một tờ, in từ máy tính một tờ cho anh chị xem.',
      ],
    },
    {
      kind: 'bang',
      title: 'Dòng máy tiệm đã làm',
      table: {
        head: ['Dòng máy', 'Việc đã làm'],
        rows: [
          ['Ricoh MP 6055', 'Cài in, cài scan, lưu kiểu hay dùng; chữa vệt đen, giấy ra cong'],
          ['Ricoh MP 7502, MP 6001', 'Tiệm dùng hằng ngày nên quen từng nút: khai khổ giấy cho khay, kẹt ở khay tay, danh bạ scan'],
          ['Ricoh MP 3554, MP 2555', 'Thay hộp mực'],
          ['Ricoh IM 2500', 'Nối mạng, cài in và scan'],
          ['Fuji ApeosPort', 'Nối lại đường in qua mạng cho máy tính'],
        ],
      },
      ghiChu: 'Hãng khác, đời khác anh chị cứ gửi ảnh tem máy, tiệm trả lời có nhận được không.',
    },
    {
      kind: 'buoc',
      title: 'Gửi gì để thợ tới một lần là đủ',
      steps: [
        { title: 'Ảnh tem máy và số đếm', text: 'Tem ở mặt sau hoặc cạnh máy. Số đếm nằm trong mục Counter trên màn hình.' },
        { title: 'Ảnh màn hình đang báo', text: 'Chụp cả màn hình, đủ mã và hai số đuôi, ví dụ SC542-00.' },
        { title: 'Hai tờ đặt cạnh nhau', text: 'Một tờ photo lỗi, một tờ in từ máy tính. Nhìn hai tờ là đoán được phần nào hỏng.' },
        { title: 'Kể việc vừa làm trước đó', text: 'Vừa đổ mực, vừa chuyển chỗ, vừa mất điện hay vừa có người sửa.' },
      ],
      mau: {
        dan: 'Tin mẫu, chép rồi sửa lại cho đúng máy của anh chị:',
        tin: 'Nhờ tiệm xem giúp máy photocopy.\nTên máy: Ricoh MP 2555, có ảnh tem kèm theo\nBị gì: photo có hai vệt đen, in từ máy tính ra thì sạch\nSố đếm, dòng Total: 128450\nTrước đó: hôm qua vừa chuyển máy sang phòng khác\nMáy của đơn vị hay máy thuê: máy của đơn vị\nChỗ đặt máy, giờ có người: số nhà, đường, phường, 8h tới 11h30',
      },
    },
    {
      kind: 'chu',
      title: 'Việc nào làm từ xa, việc nào thợ phải tới',
      paragraphs: [
        'Cài in cho máy tính mới, cài lại scan, máy tính báo không thấy máy photo: thợ làm từ xa được, miễn là máy tính còn mạng và máy photo đang bật.',
        'Kẹt giấy, photo có sọc, bản ra mờ, máy kêu to, báo mã SC thì phải mở máy, thợ tới tận nơi. Tới nơi thợ xem hai tờ thử trước, chỉ món nào mòn, báo chi phí, anh chị đồng ý mới thay. Xong thì photo và in thử trước mặt.',
        'Máy in, máy tính trong phòng cũng đang hỏng thì kể luôn một thể, xem trang [sửa máy tận nơi tại An Dương](/dich-vu-sua-chua-thiet-bi-an-duong).',
        'Máy đang thuê hoặc còn bảo hành thì gọi bên cho thuê, bên bán trước. Để người khác mở máy ra, sau này nói chuyện với họ rất khó.',
        'Cơ quan cần báo giá, nghiệm thu, hóa đơn thì nói ngay từ tin nhắn đầu, giấy tờ làm song song với sửa máy.',
      ],
    },
    {
      kind: 'chu',
      title: 'Sửa tiếp hay thuê máy',
      paragraphs: [
        'Nhìn ba thứ: mỗi tháng in bao nhiêu, máy đã chạy bao nhiêu bản, linh kiện đời đó còn dễ tìm không. Máy còn khỏe, chỉ mòn vài món thì sửa.',
        'Máy hỏng lặp lại thì hỏi thợ đã tìm ra nguyên nhân chưa. Có máy ra giấy cong mấy tháng liền, thay giấy mới vẫn cong, hỏi kỹ mới biết máy thiếu bộ đỡ ở chỗ giấy ra.',
        'Tìm rồi mà nay hỏng chỗ này mai hỏng chỗ khác, mỗi lần nghỉ là cả phòng đứng chờ, thì [thuê máy photocopy](/cho-thue-may-photocopy-an-duong) đỡ mệt hơn: hỏng có chỗ gọi, phần nào ai lo ghi sẵn trong hợp đồng, tiền trả theo tháng. Còn đang phân vân thì xem bài [nên mua hay thuê máy photocopy](/thue-hay-mua-may-photocopy), trong đó có bảng để anh chị tự điền số.',
      ],
    },
    { kind: 'vung', title: 'Tiệm tới những đâu', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Có sửa máy photocopy tại nhà, tại cơ quan không?', answer: 'Có, trong bốn phường An Dương, An Hải, An Phong, Hồng An. Máy photocopy nặng nên thợ sửa tại chỗ là chính, đừng khiêng đi. Gửi địa chỉ và ảnh máy qua Zalo 0966.228.133, tiệm xếp thợ rồi báo lại giờ.' },
    { question: 'Máy photo bị sọc đen, lau kính rồi vẫn sọc?', answer: 'Tắt máy, chờ đèn nguồn tắt hẳn rồi mới rút phích. Lau tiếp dải kính hẹp nằm sát mặt kính lớn bằng khăn mềm khô, đừng dùng cồn. Tờ giấy chạy qua khay nạp được quét ở đó. Một hạt bụi hay vết bút xóa cũng đủ kéo thành sọc suốt trang. In từ máy tính mà cũng có sọc thì vết nằm bên trong máy, để thợ xem trống và gạt.' },
    { question: 'Đổ mực rồi sao máy photo vẫn mờ?', answer: 'Mực không phải lý do duy nhất. Cụm trống yếu cũng cho ra tờ mờ, đổ thêm mực không hết. Cũng có lần tưởng hết sạch mực, thợ xem máy thì không phải.' },
    { question: 'Máy photo báo kẹt giấy nhưng không có giấy bên trong là sao?', answer: 'Máy Ricoh hiện chữ P thì tờ gốc đang mắc ở khay nạp phía trên. Chữ khác thì đóng kín mọi cửa, mở hẳn cửa trước rồi đóng lại, sau đó mới soi mẩu giấy vụn. Vẫn báo thì xem từng bước ở bài [máy photocopy báo kẹt giấy](/may-photocopy-bao-ket-giay), hoặc gửi ảnh màn hình cho tiệm.' },
    { question: 'Kẹt giấy thì tự gỡ hay để yên cho thợ?', answer: 'Thợ sắp tới thì để yên, tờ giấy nằm đâu là biết chỗ nào hỏng. Phải tự gỡ thì nhớ tránh chỗ dán nhãn nóng trước đã, cụm sấy đủ làm bỏng tay. Để máy bật, chụp ảnh chỗ kẹt, mở theo hình trên màn hình rồi kéo từ từ theo chiều giấy chạy. Giấy rách còn sót mảnh bên trong thì để thợ.' },
    { question: 'Máy photocopy báo SC, tự tắt bật có được không?', answer: 'Được một lần. Chụp màn hình trước đã, tắt máy là mất mã. Tắt bằng nút nguồn, chờ đèn tắt hẳn, đợi thêm ít nhất mười giây rồi bật lại. Riêng MP 6001, 7001, 8001, 9001 thì tắt nút tròn dưới chữ "On" trước, đèn của nút tắt hẳn rồi mới tắt nguồn chính. Hiện lại đúng mã đó thì gửi ảnh cho thợ, đừng bật tắt mãi.' },
    { question: 'Tiệm sửa những hãng nào?', answer: 'Gặp nhiều nhất là Ricoh. Hãng khác anh chị gửi ảnh tem máy, tiệm trả lời có nhận được không.' },
    { question: 'Sửa máy, đổ mực máy photo tính tiền thế nào?', answer: 'Tùy đời máy và món nào mòn. Xem máy, nói rõ phần nào phải thay, phần nào còn dùng, rồi báo chi phí. Đồng ý mới làm.' },
    { question: 'Có hóa đơn, biên bản cho cơ quan không?', answer: 'Có. Báo trước đơn vị cần báo giá, hợp đồng, nghiệm thu hay chỉ cần hóa đơn.' },
  ],
  band: { title: 'Máy photocopy đang báo lỗi?', text: 'Gửi ảnh màn hình và hai tờ thử qua Zalo 0966.228.133.' },
};
