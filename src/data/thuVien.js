/*
 * Các trang gom bài viết. "tat-ca" là thư viện chung, còn lại mỗi lĩnh vực một địa chỉ.
 * tab: tên rút gọn trên hàng lọc, để cả hàng cùng ô tìm vừa một dòng trên máy tính.
 * Tiêu đề ở đây nói về KINH NGHIỆM, không nói về dịch vụ: để Google đưa trang dịch vụ ra trước khi khách tìm thợ, tìm chỗ in.
 */
export const THU_VIEN = {
  'tat-ca': {
    to: '/kien-thuc',
    label: 'Tất cả',
    title: 'Kinh nghiệm từ việc làm hằng ngày',
    lead: 'Cách tự kiểm tra máy in, máy photocopy khi lỗi, cách chuẩn bị nội dung in bạt, cách bắt đầu tự động hóa công việc. Viết từ những việc tiệm làm hằng ngày.',
    metaTitle: 'Kinh nghiệm dùng máy in, in bạt, tự động hóa công việc',
    metaDescription: 'Bài viết từ việc tiệm làm hằng ngày: xử lý máy in, máy photocopy; chuẩn bị file, chọn bạt, làm biển; mẫu hồ sơ năng lực; giao việc lặp lại cho máy làm thay.',
  },
  'sua-may-in': {
    to: '/kien-thuc-may-in-an-duong',
    label: 'Máy in, máy tính',
    title: 'Lỗi máy in thường gặp: tự kiểm tra trước khi gọi thợ',
    lead: 'Kẹt giấy, bản in mờ, sọc, máy tính không nhận máy in. Mỗi bài chỉ rõ phần anh chị tự làm được và lúc nào nên dừng tay.',
    metaTitle: 'Lỗi máy in thường gặp: thợ ở An Dương chỉ cách tự xem',
    metaDescription: 'Lỗi máy in thường gặp: kẹt giấy, in mờ, sọc đen, máy tính không nhận máy in. Thợ sửa máy ở An Dương ghi rõ phần nào tự làm được, phần nào nên dừng tay gọi thợ.',
  },
  'sua-photocopy': {
    to: '/kien-thuc-may-photocopy-an-duong',
    label: 'Máy photocopy',
    title: 'Lỗi máy photocopy thường gặp: phần nào tự làm, phần nào để thợ',
    lead: 'Bản photo có sọc, bị mờ, máy báo kẹt giấy, báo hết mực: mỗi bài chỉ cách thử an toàn trước, rồi nói rõ lúc nào nên dừng tay. Có cả mẹo dùng hằng ngày như photo căn cước, thu A3 về A4, xem số đếm. Cần người tới tận nơi thì xem [sửa máy photocopy tại An Dương](/sua-may-photocopy-an-duong).',
    metaTitle: 'Lỗi máy photocopy thường gặp, mẹo dùng ở văn phòng',
    metaDescription: 'Bài viết về máy photocopy văn phòng: photo bị sọc, mờ, đen, kẹt giấy, báo hết mực, mã SC, cài in qua mạng, photo căn cước. Ghi rõ phần nào tự làm được.',
  },
  'in-bat': {
    to: '/kien-thuc-in-an-quang-cao-an-duong',
    label: 'In bạt, decal, biển',
    tab: 'In bạt, biển',
    title: 'Kinh nghiệm đặt in bạt, in decal, làm biển quảng cáo',
    lead: 'Chọn loại bạt, tính khổ băng rôn, viết nội dung đọc được từ xa, giữ tấm bạt bền ngoài trời.',
    metaTitle: 'Kinh nghiệm in bạt, in decal, làm biển từ tiệm ở An Dương',
    metaDescription: 'Đọc trước khi đặt in bạt, in decal, làm biển: chọn loại bạt, đo băng rôn và phông, chuẩn bị file cho nét, xếp chữ trên biển. Viết từ đơn tiệm ở An Dương đã làm.',
  },
  'tu-dong-hoa': {
    to: '/kien-thuc-tu-dong-hoa-hai-phong',
    label: 'Zalo, Excel, sổ sách',
    tab: 'Zalo, Excel',
    title: 'Zalo, Excel, sổ sách: việc lặp lại để máy làm',
    lead: 'Ghi đơn, nhắc việc, nhập phiếu, dò tiền về là việc ngày nào cũng làm, giao bớt cho máy được. Có bài kể cách tiệm đang làm, có bài là mẹo dùng Zalo, Excel, ghi sổ hộ kinh doanh để anh chị tự làm theo.',
    metaTitle: 'Bài viết về Zalo, Excel, sổ hộ kinh doanh và trợ lý AI',
    metaDescription: 'Các bài về Zalo, Excel, sổ hộ kinh doanh và trợ lý AI: ghi đơn từ tin nhắn, nhắc việc, dò tiền chuyển khoản, báo cáo cuối ngày. Có cả chỗ máy hay làm sai.',
  },
  'ho-so-nang-luc': {
    to: '/kien-thuc-ho-so-nang-luc-hai-phong',
    label: 'Hồ sơ năng lực',
    title: 'Cách làm hồ sơ năng lực công ty: nội dung, bố cục, in ấn',
    lead: 'Cần những mục nào, viết ra sao cho người đọc nắm nhanh, bao nhiêu trang thì vừa. Kèm các mẫu tiệm đã thiết kế.',
    metaTitle: 'Cách làm hồ sơ năng lực công ty: nội dung, mẫu, in ấn',
    metaDescription: 'Cách làm hồ sơ năng lực công ty: cần những mục nào, viết sao cho đối tác đọc nhanh, chụp ảnh công trình ra sao, bao nhiêu trang thì vừa. Kèm mẫu tiệm tự làm.',
  },
};
