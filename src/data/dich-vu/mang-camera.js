import { VUNG_AN_DUONG } from './chung.js';

/*
 * Mạng, Wi-Fi, camera tại An Dương. Web cũ gộp phần này vào trang sửa máy chung, từ 27/12/2026 có địa chỉ riêng.
 * Máy in, máy photo, máy tính có trang của nó, ở đây chỉ nói mạng và camera.
 */
export default {
  slug: 'lap-camera-mang-wifi-an-duong',
  updated: '2026-12-27',
  crumb: 'Camera, mạng, Wi-Fi',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'Lắp, sửa camera, mạng, Wi-Fi tại An Dương, Hải Phòng',
  tomTat: 'Lắp và sửa camera, đi dây mạng, phủ Wi-Fi các phòng, cho máy in, máy photo vào mạng.',
  metaTitle: 'Lắp, sửa camera, mạng Wi-Fi tại An Dương, Hải Phòng',
  metaDescription: 'Lắp camera, sửa camera mất hình, đi dây mạng, phủ Wi-Fi các phòng tại An Dương, Hải Phòng. Đo đường dây trước, chỉ ra chỗ hỏng rồi mới thay. Zalo 0966.228.133.',
  title: 'Lắp camera, mạng, Wi-Fi tại An\u00a0Dương, Hải\u00a0Phòng',
  lead: 'Tiệm lắp và sửa camera, mạng, Wi-Fi trong bốn phường An Dương, An Hải, An Phong, Hồng An. Wi-Fi yếu ở phòng trong, cả phòng rớt mạng, camera giật hoặc mất hình: tiệm đo đường dây trước, chỉ ra chỗ nghẽn, rồi mới nói nên thay gì.',
  image: '/anh/camera-canh-cua-cuon.webp',
  imageAlt: 'Camera xoay màu trắng gắn trên tường cạnh cửa cuốn, dây trắng đi vào chân đế',
  imagePosition: '50% 32%',
  baiViet: ['scan-ricoh-ve-may-tinh', 'loi-may-in-chia-se-windows-11', 'may-in-khong-nhan-lenh-in'],
  soBai: 4,
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Những việc nhận làm',
      intro: 'Máy in, máy photo, máy tính hỏng thì có trang riêng, mở từ trang chung [sửa máy tận nơi tại An Dương](/dich-vu-sua-chua-thiet-bi-an-duong).',
      items: [
        { ten: 'Lắp và sửa camera', moTa: 'Lắp mắt mới, thay ổ cứng đầu ghi, cài xem trên điện thoại. Mắt mất hình thì dò từ nguồn, dây tới bộ chia.' },
        { ten: 'Đi dây mạng, lắp bộ chia', moTa: 'Cho nhà ở, cửa hàng, phòng làm việc. Máy bàn, máy in, camera nên có dây riêng, đừng dồn hết vào Wi-Fi.' },
        { ten: 'Phủ Wi-Fi các phòng', moTa: 'Thêm bộ phát đúng chỗ, chung một tên mạng để đi từ phòng này sang phòng khác không phải nối lại.' },
        { ten: 'Cho máy in, máy photo vào mạng', moTa: 'Cả phòng in chung một máy, scan chạy thẳng về máy từng người.', to: '/cai-may-photocopy-in-qua-mang' },
      ],
    },
    {
      kind: 'bang',
      title: 'Xem hiện tượng, đoán chỗ hỏng',
      table: {
        head: ['Hiện tượng', 'Hay gặp do', 'Thử trước'],
        rows: [
          ['Một máy mất mạng, máy khác vẫn vào được', 'Dây, đầu cắm hoặc cài đặt của riêng máy đó', 'Cắm thử sang đầu dây đang chạy tốt'],
          ['Cả nhà mất mạng, đèn modem báo đỏ', 'Đường truyền của nhà mạng', 'Tắt modem một phút rồi bật lại. Vẫn đỏ thì gọi tổng đài nhà mạng trước'],
          ['Wi-Fi vẫn nối mà chậm, lúc được lúc mất', 'Bộ phát ở xa, tường dày, quá nhiều máy cùng dùng', 'Đứng sát bộ phát thử lại, nhanh hẳn là do sóng yếu'],
          ['Máy tính tự dưng không thấy máy in, máy scan', 'Có người cắm thêm bộ phát, hai máy nằm ở hai dải mạng khác nhau', 'Hỏi trong phòng ai vừa cắm thêm thiết bị'],
          ['Nhiều mắt camera cùng giật', 'Dây trục (sợi chính nối các bộ chia) yếu, bộ chia đời cũ chỉ chạy 100 Mbps', 'Xem các mắt bị giật có chung một bộ chia không'],
          ['Mất hẳn một mắt camera', 'Nguồn cho mắt đó, hoặc đầu dây ngoài trời ngấm nước', 'Để thợ tới, đừng tự trèo mở hộp điện'],
        ],
      },
    },
    {
      kind: 'chu',
      title: 'Đo trước, thay sau',
      paragraphs: [
        'Camera giật chưa chắc do mắt camera. Nhiều mắt dồn về một bộ chia đời cũ, máy xem hình lại kéo chung đường dây đó, thì mắt nào cũng giật. Đi lại dây trục, đổi bộ chia nhanh hơn, tách máy xem ra một đường riêng, có khi hết mà không phải thay mắt nào.',
        'Wi-Fi cũng vậy. Mua thêm bộ phát mà cắm bừa thì vẫn yếu, lại sinh ra hai dải mạng làm máy in với máy tính không thấy nhau. Xem phòng nào tường dày, chỗ nào đông người dùng, rồi mới chọn chỗ đặt.',
        'Phần thuộc về nhà mạng thì tiệm nói rõ để anh chị gọi tổng đài, khỏi tốn tiền gọi thợ.',
      ],
      image: { src: '/anh/bo-chia-poe-cap-nguon-camera.webp', alt: 'Tay cầm bộ chia mạng PoE bốn cổng cấp nguồn và hai cổng nối lên', caption: 'Bộ chia PoE: một sợi dây mạng vừa mang hình, vừa cấp điện cho mắt camera.' },
    },
    {
      kind: 'viec',
      title: 'Lắp camera, nên tính trước mấy điều',
      items: [
        { ten: 'Cần xem lại bao nhiêu ngày', moTa: 'Số ngày lưu và số mắt quyết định dung lượng ổ cứng.' },
        { ten: 'Nhìn rõ mặt hay chỉ nhìn chung', moTa: 'Cổng ra vào, quầy thu tiền cần rõ mặt thì mắt phải gần và đúng góc. Sân rộng thì cần góc bao quát.' },
        { ten: 'Ghi liên tục hay ghi khi có người', moTa: 'Nên ghi liên tục và bật thêm phần đánh dấu chuyển động. Khi xem lại thì nhảy thẳng tới đoạn có người.' },
        { ten: 'Ai được xem', moTa: 'Mỗi người một tài khoản, ai nghỉ thì xóa. Đừng để mật khẩu mặc định của hãng.' },
        { ten: 'Có chĩa sang nhà bên không', moTa: 'Chỉ quay phần của mình. Tránh cửa nhà hàng xóm, phòng thay đồ, nhà vệ sinh.' },
        { ten: 'Mất điện thì sao', moTa: 'Muốn đầu ghi vẫn chạy khi mất điện thì cần thêm bộ lưu điện cho cả đầu ghi và bộ chia.' },
      ],
    },
    {
      kind: 'buoc',
      title: 'Từ lúc gửi ảnh tới lúc kéo dây',
      steps: [
        { title: 'Ảnh chỗ đặt modem', text: 'Chụp cả modem, bộ chia, đầu ghi và mớ dây đang cắm.' },
        { title: 'Sơ đồ vẽ tay', text: 'Mấy phòng, mấy tầng, chỗ nào Wi-Fi yếu, chỗ nào cần camera.' },
        { title: 'Thợ tới đo', text: 'Đo đường dây, đo sóng từng phòng, chỉ cho anh chị xem chỗ nghẽn.' },
        { title: 'Thống nhất rồi làm', text: 'Báo thiết bị, quãng dây, chi phí. Đồng ý mới kéo dây.' },
      ],
    },
    {
      kind: 'chu',
      title: 'Máy in, máy photo nên cắm dây',
      paragraphs: [
        'Máy in dùng chung cho cả phòng thì cắm dây mạng thẳng vào máy, đừng nối Wi-Fi. Wi-Fi chập chờn một lúc là máy tính báo Offline, ai cũng tưởng máy in hỏng.',
        'Cắm dây rồi thì đặt cho máy một địa chỉ cố định. Mất điện bật lại, địa chỉ không đổi, máy tính và phần scan vẫn tìm thấy máy.',
        'Mạng vẫn chạy mà máy photo kẹt giấy, photo có sọc, báo mã lỗi thì xem trang [sửa máy photocopy tại An Dương](/sua-may-photocopy-an-duong).',
      ],
      image: { src: '/anh/cam-day-mang-vao-may-photocopy.webp', alt: 'Dây mạng trắng cắm vào cổng Ethernet phía sau máy photocopy, đèn cổng sáng', caption: 'Cổng mạng phía sau máy photocopy. Đèn sáng là dây đã thông.', position: '50% 30%' },
    },
    { kind: 'vung', title: 'Tiệm tới những đâu', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Mất mạng thì gọi tiệm hay gọi nhà mạng?', answer: 'Đèn tín hiệu trên modem đỏ hoặc tắt thì gọi tổng đài nhà mạng trước. Modem vẫn sáng bình thường mà có máy vào được, có máy không, thì lỗi ở dây và bộ phát trong nhà, nhắn tiệm.' },
    { question: 'Wi-Fi yếu ở phòng trong, mua thêm bộ phát là xong chứ?', answer: 'Chưa chắc. Đặt sai chỗ thì vẫn yếu. Nên kéo dây tới một bộ phát đặt gần phòng đó, chung tên mạng với bộ phát chính.' },
    { question: 'Xem camera trên điện thoại bị đứng hình là do đâu?', answer: 'Thường do đường mạng tải lên yếu, hoặc đang xem luồng nét cao. Chuyển sang luồng phụ (hình nhỏ hơn, nhẹ mạng hơn) trong ứng dụng rồi xem lại. Vẫn đứng thì phải đo đường dây.' },
    { question: 'Đổi mật khẩu Wi-Fi xong camera mất hình?', answer: 'Camera nối bằng Wi-Fi vẫn nhớ mật khẩu cũ, phải nối lại từng mắt. Camera đi dây thì không bị.' },
    { question: 'Lắp camera hết bao nhiêu tiền?', answer: 'Tùy số mắt, quãng dây và số ngày cần lưu hình. Gửi ảnh chỗ cần lắp qua Zalo 0966.228.133, tiệm xem rồi báo.' },
    { question: 'Ngoài An Dương có nhận lắp không?', answer: 'Chưa nhận. Tiệm chỉ lắp, chỉ sửa trong bốn phường An Dương, An Hải, An Phong, Hồng An, để còn quay lại bảo trì.' },
    { question: 'Có hóa đơn cho cơ quan, trường học không?', answer: 'Có. Báo tên đơn vị và chứng từ cần có ngay từ đầu để tiệm làm đủ giấy tờ.' },
  ],
  band: { title: 'Wi-Fi yếu hay camera mất hình?', text: 'Chụp modem, bộ chia, đầu ghi gửi qua Zalo 0966.228.133.' },
};
