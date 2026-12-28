# Web suamayinanduong.com

Trang giới thiệu tiệm Nguyễn Thành Luân, 296 Đặng Cương, An Dương, Hải Phòng: sửa máy in, sửa máy photocopy, in bạt quảng cáo, tự động hóa công việc. Có hai bản: tiếng Việt ở gốc, tiếng Anh ở `/en`.

Vite, React 19, React Router 7. Lúc dựng, mỗi trang được kết xuất sẵn thành một tệp HTML đủ chữ, tiêu đề, mô tả và dữ liệu có cấu trúc, nên Google đọc được ngay; vào trình duyệt thì React gắn tiếp vào HTML đó.

## Lệnh hay dùng

```
npm ci            cài gói
npm run dev       chạy thử lúc sửa mã
npm run build     dựng bản thật vào dist/ (dừng và báo lỗi nếu có liên kết hỏng, trùng tiêu đề, thiếu h1)
npm run preview   xem bản vừa dựng ở http://localhost:4180
npm run lint
npm test
```

Đẩy lên nhánh `main` là Vercel tự dựng và đưa lên web.

## Nội dung nằm ở đâu

| Muốn sửa | Mở tệp |
| --- | --- |
| Bài viết | `src/data/bai-viet/<đường dẫn>.json`, mỗi bài một tệp |
| Thứ tự bài trong thư viện | `src/data/thu-tu-bai.json` (bài mới hơn vẫn lên đầu) |
| Trang dịch vụ | `src/data/dich-vu/*.js`, sửa xong đổi `updated` của đúng trang đó |
| Tệp cho khách tải (mẫu hợp đồng) | `public/tai-lieu/`, trong bài ghi liên kết như thường, đuôi `.docx`, `.xlsx`, `.pdf` thì bấm vào là tải |
| Trang chủ | `src/data/trangChu.js`, `src/data/anhViec.js` |
| Menu, năm lĩnh vực, trang gom bài | `src/data/linhVuc.js`, `src/data/thuVien.js` |
| Số điện thoại, địa chỉ, giờ mở cửa | `src/lib/contact.js` |
| Tiêu đề, mô tả, dữ liệu có cấu trúc | `src/lib/seo.js` |
| Màu, cỡ chữ, khoảng cách | `src/index.css` |
| Bộ chữ: tựa Yeseva One, thân bài Commissioner cắt riêng (đầu nét hơi loe) | đầu tệp `src/index.css`, tệp chữ ở `src/fonts/` |

## Bản tiếng Anh

Trang nào cũng được gọi bằng địa chỉ tiếng Việt ở cả hai bản. Trong bài tiếng Anh, liên kết, `lienQuan`, `serviceLink.to` vẫn ghi địa chỉ tiếng Việt; lúc hiện ra trang tự đổi sang địa chỉ `/en/…`. Trang nào chưa có bản tiếng Anh thì liên kết dẫn về bản tiếng Việt, nên đăng riêng bài tiếng Việt trước vẫn được.

| Muốn sửa | Mở tệp |
| --- | --- |
| Chữ trên nút, menu, khung chat, chân trang | `src/ngon-ngu/chu-vi.js` và `chu-en.js`, hai tệp phải cùng bộ khóa |
| Bài tiếng Anh | `src/data/en/bai-viet/<đường dẫn tiếng Việt>.json`, trùng tên tệp với bài tiếng Việt, thêm `duongDan` là địa chỉ tiếng Anh |
| Tin nhắn mẫu giữ tiếng Việt | để nguyên trong `mau`, nghĩa tiếng Anh ghi ở `mauNghia` |
| Trang dịch vụ, menu, trang chủ, trang gom bài | `src/data/en/`, cùng tên với tệp ở `src/data/` |
| Địa chỉ tiếng Anh của các trang không phải bài viết | `src/data/en/dia-chi.json` |
| Hình vẽ có chữ | tên cũ thêm đuôi `-en`, ví dụ `so-do-ba-loai-bien-en.webp` |

Sửa số liệu, bước làm ở bài tiếng Việt thì sửa luôn bài tiếng Anh. `npm test` so khung của hai bản: lệch số mục, thiếu khóa, thiếu ảnh là báo.

## Ảnh

Ảnh để trong `public/anh/`. Thêm hoặc đổi ảnh xong chạy `python scripts/anh.py quet` để tạo bản nhỏ (rộng 400, 640, 800, 1080), ảnh chia sẻ và ghi kích thước vào `src/data/anh.json`. Bản nhỏ của ảnh không còn dùng thì lệnh này tự xóa, ảnh gốc thì giữ.

## Địa chỉ trang

Địa chỉ cũ nào cũng phải còn mở được, vì Google và bài trên fanpage đang dẫn tới. Muốn đổi chủ đề hay tên một trang cũ thì tra Google bằng đúng câu người ta gõ trước đã: trang đang đứng cao thì giữ nguyên chủ đề, việc mới mở địa chỉ mới. Bỏ hẳn một địa chỉ thì khai chuyển hướng trong `vercel.json`.

## Biến môi trường trên Vercel

| Tên | Dùng cho |
| --- | --- |
| `ADOBE_CLIENT_ID`, `ADOBE_CLIENT_SECRET` | mục Sang Word ở `/pdf-tools`; thiếu thì mục này tự ẩn |
| `ADMIN_PASSWORD`, `ADMIN_API_TOKEN` | đăng nhập `/admin` |
| `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` | kho Download cũ trong `api/downloads` (trang Download nay không dùng) |

## Lúc dựng

`scripts/muc-luc-bai.mjs` gom phần đầu của mọi bài thành mục lục. `scripts/ket-xuat.mjs` kết xuất từng trang, viết `sitemap.xml` và trang 404, gắn hai bản ngôn ngữ với nhau (`hreflang`), rồi kiểm tra liên kết. Trang dịch vụ và trang gom bài tự có mặt khi khai trong `dichVu.js`, `linhVuc.js`, `thuVien.js`. Thêm loại trang khác thì khai trong `ROUTES` của `src/entry-server.jsx`. Sửa trang Dịch vụ, Liên hệ, Download thì đổi `NGAY_WEB` trong tệp đó: Google chỉ tin ngày trong sitemap khi ngày luôn đúng.
