import { VUNG_AN_DUONG } from './chung.js';

/*
 * Trang chung của mảng sửa máy tại An Dương. Địa chỉ này có từ web cũ. Ngày 27/12/2026 nó đứng trong ba kết quả đầu
 * của Google khi gõ sửa máy tính, sửa máy in, sửa máy photocopy kèm "An Dương Hải Phòng", nên tên trang phải giữ đủ:
 * máy tính, máy in, máy photocopy, tận nơi, An Dương. Đừng đổi trang này sang chủ đề khác.
 * Bệnh của từng loại máy nằm ở trang riêng. Ở đây chỉ giúp người ta biết nên xem máy nào, gửi gì, gọi máy nào trước.
 */
export default {
  slug: 'dich-vu-sua-chua-thiet-bi-an-duong',
  chung: true,
  updated: '2026-12-27',
  crumb: 'Sửa máy tại An Dương',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'Sửa máy tính, máy in, máy photocopy tận nơi tại An Dương, Hải Phòng',
  tomTat: 'Máy nào hỏng thì nhắn ảnh qua Zalo, tiệm xem trước rồi hẹn thợ tới tận nơi.',
  metaTitle: 'Sửa máy tính, máy in, máy photocopy tận nơi tại An Dương',
  metaDescription: 'Sửa máy tính, máy in, máy photocopy tận nơi tại An Dương, An Hải, An Phong, Hồng An (Hải Phòng). Tìm đúng chỗ hỏng, báo chi phí rồi mới làm. Zalo 0966.228.133.',
  title: 'Sửa máy tính, máy in, máy photocopy tận nơi tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Máy tính không lên, máy in kẹt giấy, máy photo báo lỗi, cả phòng mất mạng: tiệm nhận sửa trong bốn phường An Dương, An Hải, An Phong, Hồng An. Gửi ảnh máy và câu báo lỗi qua Zalo, tiệm xem rồi trả lời làm từ xa được hay thợ phải tới tận nơi.',
  image: '/anh/mo-nap-hong-may-in-xem-bo-mach.webp',
  imageAlt: 'Máy in tháo nắp hông đặt trên bàn gỗ, lộ bo mạch xanh, bên cạnh là tua vít và hai cái kìm',
  imagePosition: '40% 45%',
  baiViet: ['may-in-khong-nhan-lenh-in', 'may-photocopy-bi-soc-den', 'cai-lai-win-co-mat-du-lieu-khong', 'scan-ricoh-ve-may-tinh', 'may-in-bi-ket-giay-an-duong', 'loi-may-in-chia-se-windows-11'],
  soBai: 6,
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Máy nào đang hỏng',
      intro: 'Mỗi loại máy có một trang riêng, ghi bệnh hay gặp và mấy bước tự thử được. Bấm vào đúng máy của anh chị.',
      items: [
        { ten: 'Sửa máy in', moTa: 'Bấm in không chạy, kẹt giấy, kéo cả tập, in mờ, có sọc. Máy để bàn Canon, HP, Brother, Ricoh.', to: '/sua-may-in-an-duong' },
        { ten: 'Đổ mực in, đổ mực máy in', moTa: 'Bản in nhạt dần, hoặc máy đòi thay hộp mực. Xem hộp trước, chỗ nào mòn thì nói rồi mới đổ.', to: '/do-muc-may-in-an-duong' },
        { ten: 'Sửa máy photocopy', moTa: 'Photo sọc, mờ, kẹt giấy, báo mã SC, scan không về máy tính.', to: '/sua-may-photocopy-an-duong' },
        { ten: 'Sửa máy tính, laptop', moTa: 'Chạy chậm, bấm nguồn không lên, màn hình xanh, cài lại Windows, thay ổ SSD.', to: '/sua-may-tinh-an-duong' },
        { ten: 'Lắp, sửa mạng, Wi-Fi, camera', moTa: 'Wi-Fi yếu ở phòng trong, cả phòng rớt mạng, camera giật hoặc mất hình.', to: '/lap-camera-mang-wifi-an-duong' },
        { ten: 'Cho thuê máy photocopy', moTa: 'Máy cũ sửa mãi vẫn hỏng, hoặc mới mở văn phòng chưa muốn bỏ tiền mua.', to: '/cho-thue-may-photocopy-an-duong' },
      ],
    },
    {
      kind: 'bang',
      title: 'Máy báo lỗi chưa chắc là máy hỏng',
      intro: 'Máy tính, máy in, máy photo dùng chung một đường mạng nên lỗi ở máy này hay hiện ra ở máy kia. Nhìn thêm một máy bên cạnh là biết nên xem chỗ nào trước.',
      table: {
        head: ['Đang bị', 'Xem chỗ này trước', 'Đọc tiếp'],
        rows: [
          ['Cả phòng không ai in được', 'Máy in rớt mạng, hoặc mất điện bật lại thì đổi địa chỉ mạng', '[Bấm in mà máy không in](/may-in-khong-nhan-lenh-in)'],
          ['Một người không in được, người khác vẫn in', 'Máy tính của người đó: chọn nhầm máy in, hoặc còn lệnh cũ nằm kẹt', '[Máy tính không in ra máy photo](/cai-may-photocopy-in-qua-mang)'],
          ['Photo có sọc, in từ máy tính ra lại sạch', 'Phần kính quét của máy photo, mực với trống không có lỗi', '[Máy photo bị sọc đen](/may-photocopy-bi-soc-den)'],
          ['In mờ, photo cũng mờ', 'Giấy ẩm, rồi tới mực, trống. Màn hình không đòi mực thì đừng đổ thêm', '[Máy photo bị mờ](/may-photocopy-bi-mo)'],
          ['Hôm qua scan được, nay tệp không về máy tính', 'Mật khẩu Windows vừa đổi, hoặc thư mục nhận bị chuyển chỗ', '[Scan không về máy tính](/scan-ricoh-ve-may-tinh)'],
          ['Windows vừa cập nhật, máy in dùng chung báo lỗi', 'Phần chia sẻ giữa hai máy tính, máy in không hỏng', '[Lỗi máy in chia sẻ](/loi-may-in-chia-se-windows-11)'],
          ['Camera giật, Wi-Fi cũng chậm theo', 'Dây mạng chính và bộ chia mạng, chưa phải mắt camera', '[Mạng, Wi-Fi, camera](/lap-camera-mang-wifi-an-duong)'],
          ['Bấm nguồn mà máy im', 'Ổ cắm, ổ nối dài. Cắm thử cái quạt vào đúng ổ đó', '[Máy photo không lên nguồn](/may-photocopy-khong-len-nguon)'],
        ],
      },
      ghiChu: 'Có mùi khét, có khói, dây điện nóng thì rút điện ngay, đừng bật thử nữa.',
    },
    {
      kind: 'chu',
      title: 'Làm từ xa, tới tận nơi hay mang máy ra tiệm',
      paragraphs: [
        'Lỗi cài đặt thì thợ làm từ xa được, miễn là máy tính còn lên và còn mạng: cài máy in, gỡ lệnh in kẹt, cài scan, lỗi Word, lỗi Zalo. Anh chị ngồi tại bàn nhìn thợ làm trên máy mình.',
        'Phải mở máy, phải đo dây thì thợ tới: kẹt giấy, photo có sọc, máy không lên nguồn, Wi-Fi chập chờn. Máy photocopy cứ để nguyên chỗ, thợ mang đồ tới, đừng khiêng đi.',
        'Máy in để bàn, laptop, thùng máy tính ở gần thì mang ra 296 Đặng Cương cho nhanh. Nhớ mang theo dây nguồn, máy in thì để nguyên hộp mực bên trong.',
      ],
      image: { src: '/anh/kiem-tra-duong-giay-may-photocopy.webp', alt: 'Tay thợ chỉ vào đường giấy bên trong máy photocopy đang mở cửa hông', caption: 'Máy photocopy hỏng phần kéo giấy thì phải mở cửa xem tận nơi.' },
    },
    {
      kind: 'buoc',
      title: 'Gửi bốn thứ này, thợ đỡ phải hỏi lại',
      steps: [
        { title: 'Ảnh tem máy', text: 'Tem dán mặt sau, cạnh hông hoặc dưới đáy. Chụp rõ dòng tên máy.' },
        { title: 'Ảnh chỗ báo lỗi', text: 'Màn hình, đèn đang nháy, hoặc tờ giấy vừa in hỏng. Chụp thẳng, đủ sáng.' },
        { title: 'Hỏng từ lúc nào', text: 'Vừa mất điện, vừa chuyển bàn, vừa đổ mực, vừa cập nhật Windows thì kể luôn. Đã thử gì cũng kể.' },
        { title: 'Địa chỉ, giờ có người', text: 'Cơ quan thì ghi thêm tên phòng và người gặp, để thợ tới không phải đứng chờ ngoài cổng.' },
      ],
      mau: {
        dan: 'Tin mẫu, chép rồi sửa lại cho đúng máy của anh chị:',
        tin: 'Nhờ tiệm xem giúp máy in.\nTên máy: Canon LBP2900, có ảnh tem kèm theo\nBị gì: kéo một lần ba bốn tờ rồi kẹt\nTừ lúc nào: sáng nay, sau khi mở ram giấy mới\nĐã thử: đổi giấy khác, vẫn thế\nChỗ đặt máy: số nhà, đường, phường\nGiờ có người: 8h tới 11h30',
      },
    },
    {
      kind: 'buoc',
      title: 'Mấy máy hỏng một lúc thì gọi máy nào trước',
      intro: 'Mất điện, sét đánh gần, chuyển văn phòng xong hay gặp cảnh này. Làm theo thứ tự dưới đây thì ít mất việc nhất.',
      steps: [
        { title: 'Ổ cứng kêu lạch cạch', text: 'Tắt ngay máy tính đó, đừng chép tiếp. Máy in hỏng còn đợi được, tệp mất rồi khó lấy lại.' },
        { title: 'Mạng của cả phòng', text: 'Mạng đứt thì in, scan, camera đứng theo. Có mạng trở lại, mấy lỗi kia nhiều khi tự hết.' },
        { title: 'Máy dùng chung', text: 'Máy photo, máy in của cả phòng. Trong lúc chờ thì in tạm sang máy khác.' },
        { title: 'Máy riêng từng người', text: 'Máy chậm, máy in để bàn. Gom vào một tin, kèm ảnh tem từng máy, thợ tới một lần làm luôn.' },
      ],
    },
    { kind: 'vung', title: 'Thợ tới tận nơi ở những đâu', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Sửa tại nhà hay chỉ sửa cho cơ quan?', answer: 'Cả hai, miễn là trong bốn phường An Dương, An Hải, An Phong, Hồng An. Nhắn địa chỉ và ảnh máy qua Zalo 0966.228.133, tiệm xếp thợ rồi báo lại giờ.' },
    { question: 'Có báo giá trước khi sửa không?', answer: 'Có. Tiệm xem máy, chỉ ra chỗ hỏng, báo chi phí, anh chị đồng ý rồi mới làm. Chưa nhìn thấy máy thì tiệm chưa nói giá, vì cùng một câu báo lỗi có khi chỉ phải chỉnh lại, có khi phải thay đồ.' },
    { question: 'Một lần thợ tới có xem được cả máy in lẫn máy tính không?', answer: 'Được. Kể đủ từng máy trong cùng một tin nhắn để thợ mang đúng đồ theo.' },
    { question: 'Không biết máy mình là đời nào thì làm sao?', answer: 'Chụp cả cái máy và mọi miếng tem trên đó. Máy in không thấy tem thì mở phần máy in trong cài đặt Windows, chụp danh sách tên máy gửi tiệm.' },
    { question: 'Đưa máy tính cho thợ có sợ mất tệp không?', answer: 'Tệp nào quan trọng thì nói trước, tiệm chép ra một bản rồi mới động vào ổ cứng. Từng bước giữ dữ liệu có ở trang [sửa máy tính, laptop](/sua-may-tinh-an-duong).' },
    { question: 'Máy còn bảo hành của hãng thì có nên gọi tiệm không?', answer: 'Gọi hãng hoặc nơi bán trước, vì mở máy ra có khi mất bảo hành. Lỗi cài đặt, lỗi mạng không phải mở máy thì nhắn tiệm được.' },
    { question: 'Chủ nhật có thợ không?', answer: 'Chủ nhật tiệm mở từ khoảng 8h nhưng thợ nghỉ. Lỗi cài đặt thì nhắn ảnh, tiệm xem có làm từ xa được không. Phải tới tận nơi thì hẹn từ thứ Hai, gấp quá xin gọi trước.' },
    { question: 'Cơ quan cần hóa đơn, nghiệm thu thì sao?', answer: 'Tiệm làm được. Nói tên đơn vị, mã số thuế và giấy tờ cần có ngay từ đầu.' },
  ],
  band: { title: 'Máy nào đang hỏng?', text: 'Gửi ảnh máy và câu báo lỗi qua Zalo 0966.228.133, hoặc gọi thẳng.' },
};
