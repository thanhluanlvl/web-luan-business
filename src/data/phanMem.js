/*
 * Danh sách phần mềm ở trang /download, viết thẳng ở đây. Trước kia lấy qua /api/downloads, khách phải chờ 11 giây rồi gặp lỗi.
 * Thêm bộ cài mới: thêm một dòng ở đây và một dòng ở src/data/en/phanMem.js.
 * Phần mềm của tiệm: link tải ngắn trên VPS, tệp nén .zip (EXE trần hay bị trình duyệt chặn).
 * PHAN_MEM ai cũng dùng được; RIENG phải có tài khoản hoặc mật khẩu do tiệm cấp.
 */
export const PHAN_MEM = [
  {
    name: 'IT HelpDesk cho Windows 10, 11',
    description: 'Cài vào máy để tiệm hỗ trợ sửa máy tính, máy in từ xa. Dùng khi tiệm nhắn anh chị cài.',
    url: 'https://rustdesk.suamayinanduong.com/hd',
  },
  {
    name: 'IT HelpDesk cho Windows 7, máy 32-bit',
    description: 'Bản nhẹ của IT HelpDesk, cài cố định, chạy được từ Windows 7 tới Windows 11, cả máy 32-bit. Dùng cho máy cũ không cài được bản trên. Không rõ máy Windows mấy thì tải bản này.',
    url: 'https://rustdesk.suamayinanduong.com/dl-it/LuanHelpdesk-Win7-x86.zip',
  },
  {
    name: 'IT HelpDesk dùng một lần',
    description: 'Không cài vào máy: mở lên là tiệm vào hỗ trợ được, sửa xong tự gỡ, tự xoá. Chạy được từ Windows 7 tới Windows 11.',
    url: 'https://rustdesk.suamayinanduong.com/dl-it/LuanHelpdesk-1lan.zip',
  },
  {
    name: 'Ricoh Scan Setup',
    description: 'Tự cài scan về máy tính và cài máy in cho máy photocopy Ricoh, chỉ cần nhập IP của máy. Cách dùng ghi ở trang mở ra khi bấm Tải về. Cài xong mà scan vẫn không về thì dò theo bài [máy Ricoh không scan được về máy tính](/scan-ricoh-ve-may-tinh).',
    url: 'https://rustdesk.suamayinanduong.com/ricoh',
  },
  {
    name: 'Chuyển số thành chữ cho Excel',
    description: 'Hàm =VND() đọc số tiền thành chữ tiếng Việt, chạy được Office 32-bit và 64-bit. Bảng tính cũ dùng vnTools không phải sửa. Máy đang bật vnTools thì bộ cài sẽ tắt nó đi, vì hai bên trùng tên hàm. Đọc thêm [cách chuyển số thành chữ trong Excel](/chuyen-so-thanh-chu-excel).',
    url: 'https://rustdesk.suamayinanduong.com/chuyenso',
  },
];

export const RIENG = [
  {
    name: 'Trợ lý AI cho máy',
    description: 'Cài và đăng nhập một lần, trợ lý AI của tiệm dùng chính tài khoản Claude hoặc ChatGPT trên máy anh chị để làm việc giúp. Cần tài khoản AI trả phí.',
    url: 'https://rustdesk.suamayinanduong.com/ai',
  },
  {
    name: 'Đọc số đếm máy photocopy Ricoh',
    description: 'Mỗi ngày tự đọc số đếm (counter) của máy photocopy Ricoh trong mạng nội bộ và gửi về tiệm. Dành cho khách thuê máy, cài bằng mật khẩu do tiệm cấp.',
    url: 'https://rustdesk.suamayinanduong.com/counter',
  },
  {
    name: 'Thư viện của Luân',
    description: 'Bộ cài và driver hay dùng, để trên Google Drive. Cần tài khoản đã được tiệm chia sẻ.',
    url: 'https://drive.google.com/drive/folders/1L85wvVtM0dhzkNmI6G1zKLBYcVwiUPUs?usp=drive_fs',
    drive: true,
  },
];
