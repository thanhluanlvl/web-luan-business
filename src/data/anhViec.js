/*
 * Ảnh của tiệm, chia theo trang. wide: ảnh chiếm hai cột.
 * Lưới ba cột: sắp sao cho mỗi hàng đủ ba ô (ảnh rộng tính hai ô).
 * Chú thích nói đúng cái có trong ảnh. Hình dựng thì ghi rõ là phối cảnh hoặc hình dựng 3D. Ảnh khách gửi thì đừng ghi là thợ chụp.
 */
const A = (ten) => `/anh/${ten}.webp`;

export const ANH_VIEC = [
  { src: A('bang-ron-cong-nha-van-hoa'), wide: true, alt: 'Băng rôn nền đỏ chữ vàng căng phẳng trên cổng nhà văn hóa, phía trên có hàng cờ hội', caption: 'Băng rôn căng khung trên cổng nhà văn hóa', position: '50% 22%' },
  { src: A('mo-nap-hong-may-in-xem-bo-mach'), alt: 'Máy in tháo nắp hông, lộ bo mạch xanh, bên cạnh là kìm và tua vít trên mặt bàn gỗ', caption: 'Tháo nắp hông máy in, kiểm tra bo mạch' },
  { src: A('decal-phong-tu-van-hoc-duong'), alt: 'Hai tấm decal Không gian chia sẻ và Cẩm nang tâm lý học đường dán trên tường phòng tư vấn', caption: 'Decal dán tường phòng tư vấn của một trường học' },
  { src: A('phong-hoi-nghi-hoi-truong'), alt: 'Phông hội nghị treo giữa rèm nhung xanh trong hội trường, hai bên có bục phát biểu và tượng Bác', caption: 'Phông hội nghị 4,8 × 2,5 m trong hội trường' },
  { src: A('hop-tuyen-truyen-bon-mat'), alt: 'Hộp tuyên truyền bốn mặt bọc bạt đỏ in tranh cổ động đặt trên vỉa hè', caption: 'Hộp bạt bốn mặt đặt vỉa hè, đi hướng nào cũng đọc được' },
  { src: A('trong-dr-2385-hop-muc-tn-2385'), alt: 'Cụm trống DR-2385 lồng hộp mực TN-2385 của máy in Brother đặt trên bàn', caption: 'Máy Brother: trống và hộp mực thay riêng', position: '50% 40%' },
  { src: A('gian-hang-3d-am-thuc'), wide: true, alt: 'Hình dựng 3D dãy bốn gian hàng lễ hội mái trắng, mỗi gian một màu bạt', caption: 'Hình dựng 3D dãy gian hàng, khách duyệt xong mới in', position: '50% 45%' },
];

export const ANH_IN_BAT = [
  { src: A('cong-co-dong-bat-cang-khung'), wide: true, alt: 'Cổng cơ quan treo băng rôn ngang và hai pano dọc ốp trụ, trời xanh', caption: 'Băng ngang 9,5 × 1,1 m cùng hai pano dọc ốp trụ cổng' },
  { src: A('bang-ron-cong-co-quan'), alt: 'Băng rôn nền đỏ chữ vàng có cành sen treo trên cổng nhà văn hóa', caption: 'Băng rôn cổng 5 × 0,6 m' },
  { src: A('phong-doi-thoai-ngay-nha-giao'), alt: 'Thợ quay lưng đang bắn mép tấm phông hội nghị cao quá đầu người', caption: 'Bắn nốt mép tấm phông 4,3 × 3,4 m' },
  { src: A('gian-hang-3d-chuyen-doi-so'), wide: true, alt: 'Hình dựng 3D bốn gian hàng lễ hội bọc bạt in, gian màu xanh ở gần nhất', caption: 'Hình dựng 3D gian hàng lễ hội: băng tên, bạt cột, phông hậu cùng bộ', position: '50% 46%' },
  { src: A('hop-tuyen-truyen-tranh-co-dong'), alt: 'Hộp tuyên truyền bọc bạt nhìn chéo góc, thấy rõ hai mặt tranh cổ động', caption: 'Hộp bạt bốn mặt, mép bạt gập kín khung', position: '50% 55%' },
  { src: A('gian-hang-ocop-truoc-sanh'), alt: 'Gian hàng nông sản trước sảnh có băng tên, hai cột bọc bạt và phông phía sau', caption: 'Gian hàng nông sản đã lắp trước sảnh' },
  { src: A('bang-ron-tren-hang-rao-tru-so'), alt: 'Băng rôn nền đỏ chữ vàng căng phẳng trên hàng rào song sắt, chụp ngoài nắng', caption: 'Băng rôn hàng rào, chữ to để đứng xa vẫn đọc được' },
  { src: A('day-pano-san-truong'), wide: true, alt: 'Dãy pano đứng cắm cờ dọc sân trường, tấm đỏ và tấm xanh xen nhau', caption: 'Dãy pano khẩu hiệu dọc sân trường', position: '50% 62%' },
  { src: A('may-in-bat-kho-lon-dang-chay'), alt: 'Máy in khổ lớn đang in tấm băng rôn nền đỏ chữ vàng viền hoa sen', caption: 'Máy in khổ lớn tại tiệm đang chạy băng rôn' },
];

export const ANH_DUYET_BAT = [
  { src: A('phoi-canh-bang-ron-khai-mac-le-hoi'), alt: 'Phối cảnh băng rôn khai mạc lễ hội ghép lên ảnh chụp sân đình', caption: 'Phối cảnh gửi duyệt, tên lễ hội còn để chữ trắng', position: '50% 0%' },
  { src: A('bang-ron-khai-mac-le-hoi'), wide: true, alt: 'Băng rôn khai mạc lễ hội treo dưới giàn rèm đỏ trắng, buổi tối có đèn', caption: 'Tấm đã treo: tên lễ hội đổi sang chữ vàng trước khi in' },
];

export const ANH_IN_AN = [
  { src: A('decal-goc-se-chia-yeu-thuong'), wide: true, alt: 'Tranh decal góc sẻ chia yêu thương dán tường phòng tư vấn tâm lý học đường', caption: 'Tranh decal 2,5 × 1,2 m dán tường phòng tư vấn', position: '50% 34%' },
  { src: A('bien-chi-dan-phong'), alt: 'Biển chỉ dẫn nền xanh đậm chữ trắng có mũi tên gắn trên tường vàng', caption: 'Biển chỉ dẫn 60 × 30 cm gắn tường' },
  { src: A('dan-chu-decal-len-kinh'), alt: 'Bàn tay giữ miếng decal đỏ trên vách kính, giữa những chữ đỏ cắt rời', caption: 'Chữ decal cắt rời trên vách kính' },
  { src: A('chu-decal-vach-kinh-quay'), alt: 'Chữ decal đỏ cắt rời và số quầy trong vòng tròn dán trên vách kính', caption: 'Tên quầy bằng chữ decal cắt rời', position: '36% 50%' },
  { src: A('bia-kep-ho-so-truong-hoc'), alt: 'Chồng bìa kẹp hồ sơ màu xanh in tên và biểu trưng trường học', caption: 'Bìa kẹp hồ sơ in tên và biểu trưng trường' },
  { src: A('phong-bi-in-theo-mau-co-quan'), alt: 'Phong bì trắng in tên cơ quan màu xanh dương đặt trên bàn gỗ cạnh cây bút', caption: 'Khách gửi ảnh mẫu đang dùng, tiệm in thêm đúng kiểu' },
  { src: A('phong-hoi-truong-tram-y-te'), alt: 'Hội trường rèm đỏ xanh có logo ngành y tế, biển chữ vàng và bục phát biểu dán chữ', caption: 'Logo, biển chữ và chữ dán mặt bục trong hội trường', position: '12% 50%' },
  { src: A('xe-day-va-phong-livestream'), alt: 'Xe đẩy tủ kính và phông nền quảng bá nông sản cùng một bộ nhận diện', caption: 'Xe đẩy và phông làm cùng một bộ nhận diện' },
];

export const ANH_DUYET_BIEN = [
  { src: A('phoi-canh-bien-hop-den-ban-ngay'), wide: true, alt: 'Phối cảnh biển hộp đèn nền xanh chữ trắng gắn trên cổng trạm y tế, xem ban ngày', caption: 'Phối cảnh biển hộp đèn, xem ban ngày', position: '50% 0%' },
  { src: A('phoi-canh-bien-chu-noi-cong'), alt: 'Phối cảnh biển vuông nền đỏ chữ nổi màu vàng gắn ở tường rào cổng cơ quan', caption: 'Phối cảnh biển chữ nổi gắn tường rào' },
  { src: A('phoi-canh-bien-ngang-tren-cong'), alt: 'Phối cảnh biển ngang nền đỏ chữ vàng đặt trên hai trụ cổng', caption: 'Phối cảnh biển ngang đặt trên hai trụ cổng' },
  { src: A('phoi-canh-bien-hop-den-ban-dem'), wide: true, alt: 'Phối cảnh cùng biển hộp đèn đó lúc trời tối, đèn trong biển đã bật', caption: 'Vẫn biển hộp đèn đó, xem lúc lên đèn', position: '50% 0%' },
];

export const ANH_MAY_IN = [
  { src: A('mo-nap-hong-may-in-xem-bo-mach'), wide: true, alt: 'Máy in tháo nắp hông, lộ bo mạch xanh, bên cạnh là kìm và tua vít trên mặt bàn gỗ', caption: 'Tháo nắp hông, kiểm tra bo mạch', position: '50% 45%' },
  { src: A('con-lan-keo-giay-may-in'), alt: 'Bàn tay cầm bánh cao su kéo giấy vừa tháo khỏi máy', caption: 'Bánh kéo giấy: cao su chai thì trượt, giấy không lên', position: '50% 30%' },
  { src: A('man-hinh-bao-hop-muc-lap-chua-khop'), alt: 'Màn hình máy in báo Print Cart. Set Error', caption: 'Print Cart. Set Error: máy chưa nhận hộp mực, lắp lại cho khớp rồi thử', position: '50% 20%' },
  { src: A('trong-dr-2385-hop-muc-tn-2385'), alt: 'Cụm trống DR-2385 lồng hộp mực TN-2385 của máy in Brother', caption: 'Máy Brother: trống và hộp mực thay riêng', position: '50% 40%' },
  { src: A('rut-giay-khoi-khay-may-in'), alt: 'Bàn tay rút tập giấy bị máy in cuốn vào cùng lúc', caption: 'Canon LBP2900 kẹt cả tập: nhấc hộp mực ra trước rồi mới kéo giấy' },
];

export const ANH_HOP_MUC = [
  { src: A('trong-dr-2385-hop-muc-tn-2385'), alt: 'Cụm trống DR-2385 lồng hộp mực TN-2385 của máy in Brother', caption: 'Laser đen trắng Brother: trống và hộp mực thay riêng', position: '50% 40%' },
  { src: A('bon-hop-muc-may-in-laser-mau'), alt: 'Máy in laser màu mở nắp, bên trong có bốn hộp mực nằm song song', caption: 'Laser màu: bốn hộp mực, hết màu nào thay màu đó' },
  { src: A('binh-muc-may-in-phun'), alt: 'Ba bình mực xanh, hồng, vàng của máy in phun mở nắp', caption: 'In phun: châm mực nước vào bình, đúng màu từng ngăn', position: '50% 60%' },
];

export const ANH_PHOTOCOPY = [
  { src: A('man-hinh-bao-ket-giay'), wide: true, alt: 'Màn hình máy photocopy báo Paper Misfeed J019 kèm sơ đồ vị trí kẹt', caption: 'Màn hình chỉ sẵn vị trí kẹt bằng chữ cái, máy này là A, B, C và Z' },
  { src: A('mo-cua-hong-may-photocopy-ricoh'), alt: 'Máy photocopy Ricoh mở cửa hông, lộ các cụm lăn giấy màu đen bên trong', caption: 'Mở cửa hông ra mới thấy hết đường giấy', position: '70% 50%' },
  { src: A('dai-kinh-quet-hep-may-photocopy'), alt: 'Mặt kính máy photocopy tháo ra, dải kính hẹp chạy dọc mép dưới ảnh, phía trên là tấm dẫn giấy màu đen vừa tháo', caption: 'Dải kính hẹp ở mép dưới ảnh, chụp lúc thợ tháo máy', position: '50% 78%' },
  { src: A('ma-loi-sc121-tren-man-hinh-ricoh'), alt: 'Màn hình máy photocopy báo Functional Problems, mã SC121-00', caption: 'Báo mã SC: chụp lại mã rồi mới tắt bật, một lần thôi' },
  { src: A('day-dut-khoi-giac-may-photocopy'), alt: 'Bó dây trong máy photocopy, một sợi xanh đã đứt rời khỏi giắc cắm trắng', caption: 'Một sợi dây đứt khỏi giắc cũng đủ làm máy báo lỗi' },
  { src: A('cam-bien-giay-may-photocopy'), alt: 'Tay thợ cầm cảm biến giấy nhỏ vừa tháo khỏi máy photocopy', caption: 'Cảm biến giấy tháo ra để tìm đúng loại thay' },
  { src: A('giay-quan-o-khay-ra-may-photocopy'), alt: 'Giấy ra khỏi máy photocopy bị quăn, dồn kín khay', caption: 'Giấy ra bị quăn, dồn kín khay' },
  { src: A('ricoh-bao-scan-sai-mat-khau-thu-muc'), alt: 'Màn hình máy Ricoh báo Authentication with the destination has failed khi quét', caption: 'Quét không về máy tính: máy báo sai tên hoặc mật khẩu của thư mục nhận', position: '50% 45%' },
];
