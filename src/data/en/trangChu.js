/* Bản tiếng Anh của src/data/trangChu.js: cùng ảnh, cùng thứ tự, cùng địa chỉ (địa chỉ tiếng Việt), chỉ khác chữ. */
export const PHUON = [
  {
    to: '/sua-may-in-an-duong',
    title: 'Printer repair',
    place: 'In An Duong',
    image: '/anh/phuon-sua-may-in.webp',
    alt: 'Printer control panel asking for a new cartridge, with the red light on',
  },
  {
    to: '/sua-may-photocopy-an-duong',
    title: 'Photocopier repair',
    place: 'In An Duong',
    image: '/anh/phuon-sua-photocopy.webp',
    position: '50% 0%',
    alt: 'White Ricoh photocopier with four paper trays standing in an office',
  },
  {
    to: '/in-bat-hai-phong',
    title: 'Banner printing',
    place: 'Across Hai Phong',
    image: '/anh/phuon-in-bat.webp',
    alt: 'Our large-format printer running a red banner with yellow lettering',
  },
  {
    to: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    title: 'Automation',
    place: 'Across Hai Phong',
    image: '/anh/phuon-tu-dong-hoa-en.webp',
    imagePhone: '/anh/phuon-tu-dong-hoa-dien-thoai-en.webp',
    position: '50% 0%',
    alt: 'Illustration: a customer orders a banner by chat and the software notes the job',
  },
];

export const MANG = [
  {
    title: 'Printer repair in An Duong',
    to: '/sua-may-in-an-duong',
    text: 'Paper jams, faint prints, black streaks, error messages, a computer that cannot find the printer. Bring the machine to our shop, or we come to your home or office in the four wards of An Duong, An Hai, An Phong and Hong An.',
    links: [
      { to: '/dich-vu-sua-chua-thiet-bi-an-duong', label: 'On-site repair: computers, printers, photocopiers' },
      { to: '/do-muc-may-in-an-duong', label: 'Printer toner refills' },
      { to: '/sua-may-tinh-an-duong', label: 'Computer and laptop repair' },
      { to: '/may-in-khong-nhan-lenh-in', label: 'You press Print and nothing comes out: what to check first' },
      { to: '/may-in-bi-mo-soc-lem-muc', label: 'Faint, streaked or smudged prints: read the marks, find the fault' },
    ],
  },
  {
    title: 'Photocopier repair in An Duong',
    to: '/sua-may-photocopy-an-duong',
    text: 'Faint copies, black lines, paper jams, SC codes, scans that never reach the computer. Our technician looks at the machine, tells you which parts are worn and which still have life in them, then gives you the cost. For the four wards of the An Duong area.',
    links: [
      { to: '/cho-thue-may-photocopy-an-duong', label: 'Photocopier rental' },
      { to: '/photo-can-cuoc-hai-mat-mot-to', label: 'Copy both sides of an ID card onto one sheet' },
      { to: '/may-photocopy-bi-soc-den', label: 'Black lines on copies: where to clean' },
      { to: '/may-photocopy-bao-ket-giay', label: 'The machine says paper jam but there is no paper' },
      { to: '/lap-camera-mang-wifi-an-duong', label: 'Networks, Wi-Fi and cameras for offices' },
    ],
  },
  {
    title: 'Banner printing in Hai Phong',
    to: '/in-bat-hai-phong',
    text: 'Banners, stage and event backdrops, framed panels, box displays. We design, print, stretch the banner over a frame and install it on site.',
    links: [
      { to: '/dich-vu-in-an-quang-cao-an-duong', label: 'Shop signs, decals, printing' },
      { to: '/thi-cong-bien-hieu-bien-quang-cao-an-duong', label: 'Sign making and installation in An Duong' },
      { to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong', label: 'Envelopes, folders, wedding cards, name labels' },
      { to: '/thiet-ke-ho-so-nang-luc', label: 'Company profile design' },
      { to: '/do-the-thao-giai-bong-da', label: 'Football kits, trophies, medals' },
      { to: '/dat-in-bat-tai-hai-phong-qua-zalo', label: 'Order a banner in Hai Phong through Zalo' },
      { to: '/bang-ron-treo-cong-kho-bao-nhieu', label: 'What size should a gate banner be?' },
    ],
  },
  {
    title: 'Business automation in Hai Phong',
    to: '/tu-dong-hoa-doanh-nghiep-hai-phong',
    text: 'The one-person business: one owner and an AI assistant run the office side. Software takes on writing down orders from Zalo messages, sending reminders, entering purchase slips, matching incoming payments. At the end of the month it takes the photocopier counter readings and puts together the list of who owes what. The owner checks it before anything is sent.',
    links: [
      { to: '/chatbot-zalo-ai-cho-cua-hang', label: 'Zalo AI chatbots for shops' },
      { to: '/thong-bao-doanh-thu-ho-kinh-doanh-2026', label: 'Household businesses: reporting your 2026 revenue' },
      { to: '/chuyen-so-thanh-chu-excel', label: 'Turn numbers into Vietnamese words in Excel' },
      { to: '/download', label: 'Software we made ourselves, free to download' },
      { to: '/mau-tin-nhan-nhac-no', label: 'Polite payment reminders in Vietnamese' },
    ],
  },
];

export const GUI_GI = [
  {
    title: 'A faulty printer or photocopier',
    items: ['A photo of the label on the machine, usually on the back, the side or underneath', 'A photo of the bad print, or of the error on the display', 'Your home or office address'],
  },
  {
    title: 'A banner or a sign',
    items: ['The text, typed as a message. If it is in Vietnamese, with all the accents', 'Width by height, and a photo of the spot where it will hang', 'The day you need it'],
  },
  {
    title: 'Automation',
    items: ['One job that you have to repeat every day', 'Where you keep it now: Zalo, Excel or a notebook', 'Roughly how many times a day'],
  },
];
