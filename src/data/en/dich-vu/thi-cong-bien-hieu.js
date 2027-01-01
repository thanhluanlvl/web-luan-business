import { ANH_DUYET_BIEN } from '../anhViec.js';

/*
 * Bản tiếng Anh của trang Thi công biển hiệu, biển quảng cáo tại An Dương (src/data/dich-vu/thi-cong-bien-hieu.js).
 * Sửa bảng, các bước, câu hỏi ở bản tiếng Việt thì sửa cả ở đây.
 */
const A = (ten) => `/anh/${ten}.webp`;

const ANH_BIEN_3D = [
  { src: A('phoi-canh-3d-day-pho-ba-loai-bien-ban-ngay'), wide: true, alt: '3D render of three shopfronts by day: a red banner sign, a green alu sign with raised gold letters, and a white and green lightbox', caption: '3D render: three sign types at the same 4.3 × 1.1 m size, by day' },
  { src: A('phoi-canh-3d-bien-bat-khung-sat'), alt: '3D render of a red banner sign on a steel frame with two floodlights on arms above it', caption: '3D render: banner on a steel frame, lit from above' },
  { src: A('phoi-canh-3d-bien-alu-chu-noi-ban-ngay'), alt: '3D render of a dark green alu sign with raised gold letters, daytime view', caption: '3D render: alu face with raised letters, by day' },
  { src: A('phoi-canh-3d-day-pho-ba-loai-bien-len-den'), wide: true, alt: '3D render of the same street after dark: the banner is floodlit, the raised letters glow, the lightbox face is lit', caption: '3D render: the same street with the lights on' },
  { src: A('phoi-canh-3d-bien-alu-chu-noi-len-den'), alt: '3D render of the raised-letter sign after dark, each letter glowing on the dark green face', caption: '3D render: raised letters after dark, only the letters glow' },
  { src: A('phoi-canh-3d-bien-hop-den-len-den'), alt: '3D render of the lightbox after dark, the whole face evenly lit, with a double-sided projecting box at the corner', caption: '3D render: lightbox and projecting box after dark' },
];

const ANH_BIEN_DA_LAM = [
  { src: A('phong-hoi-truong-tram-y-te'), wide: true, alt: 'A hall with red and blue curtains, a health-service logo, gold lettering and a lectern with cut letters', caption: 'Lettering and a logo fixed to the curtain of a meeting hall', position: '12% 50%' },
  { src: A('bien-chi-dan-phong'), alt: 'A dark blue direction sign with white text and an arrow on a yellow wall', caption: 'A 60 × 30 cm direction sign on a wall' },
  { src: A('chu-decal-vach-kinh-quay'), alt: 'Red cut letters and a counter number in a circle on a glass partition', caption: 'Counter names in cut letters on glass', position: '36% 50%' },
  { src: A('cong-co-dong-bat-cang-khung'), wide: true, alt: 'An office gate with a wide banner across the top and two tall panels on the pillars, under a blue sky', caption: 'A framed banner over a gate and two panels on the pillars' },
  { src: A('chu-noi-sang-den-bien-co-quan'), alt: 'Close view of an office name sign after dark: raised letters lit in warm yellow on a dark face with a lit border', caption: 'Lit raised letters on an office name sign, photographed after dark' },
  { src: A('pano-bat-le-ra-quan-san-tru-so'), alt: 'Large yellow and red banner board standing in an office yard, with a road printed along its base', caption: 'Banner board set up in an office yard for a ceremony' },
  { src: A('bien-bat-lan-can-ban-cong-tru-so'), wide: true, alt: 'Long red banner sign with yellow lettering stretched along a first-floor balcony rail of an office building', caption: 'Banner sign stretched along a first-floor balcony rail' },
];

export default {
  slug: 'thi-cong-bien-hieu-bien-quang-cao-an-duong',
  crumb: 'Sign making and installation',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'Shop sign making and installation in An Duong, Hai Phong',
  tomTat: 'We measure the front of the building, make a mock-up, then build and install shop signs, office signs, lightboxes, banner signs on steel frames and direction signs.',
  metaTitle: 'Sign making and installation in An Duong, Hai Phong',
  metaDescription: 'Shop signs and advertising signs made and installed in An Duong, Hai Phong: banner signs on steel frames, raised letters, lightboxes. You approve a mock-up first.',
  title: 'Shop sign making and installation in An\u00a0Duong, Hai\u00a0Phong',
  lead: 'Our shop is at 296 Dang Cuong, An Duong. We make and install shop signs, name signs for offices, lightboxes, banner signs on steel frames and direction signs. Send a photo of the front of your building and we place the design on the exact spot. Our installers start only when you have approved it.',
  image: '/anh/phoi-canh-3d-day-pho-ba-loai-bien-ban-ngay.webp',
  imageAlt: '3D render of three shopfronts: a banner sign on a steel frame, an alu sign with raised letters, and a lightbox',
  imagePosition: '50% 45%',
  baiViet: ['thi-cong-bien-hieu-an-duong', 'lam-bien-quang-cao-cua-hang-an-duong', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet', 'chon-vat-lieu-in-bat-decal-ngoai-troi', 'in-decal-an-duong'],
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Signs we make and install',
      items: [
        { ten: 'Shop signs', moTa: 'Shopfront signs for restaurants, pharmacies, grocery shops, hair salons and repair garages. What you sell goes biggest, then the name and the phone number.', to: '/lam-bien-quang-cao-cua-hang-an-duong' },
        { ten: 'Banner signs on steel frames', moTa: 'Good for a new shop, a rented building or wording that may still change. Later you replace only the printed banner and keep the frame.' },
        { ten: 'Aluminium composite signs with raised letters', moTa: 'A flat aluminium composite panel (alu) with raised letters fixed on top. It keeps the shopfront tidy and suits a business that will stay in one place.' },
        { ten: 'Lightbox signs', moTa: 'The face is lit from inside, so it is easy to read at night. We send both a daytime view and a night view for approval.' },
        { ten: 'Name signs for offices, schools and health stations', moTa: 'Gate signs, lettering for meeting halls and room name signs. Typeface and colours follow the design your organisation already uses.' },
        { ten: 'Direction signs, rules boards and room signs', moTa: 'The whole set shares one typeface and one colour. Send the list of room names and the size of each sign.' },
        { ten: 'Large display panels', moTa: 'Panels on the front of an office building, and framed panels in a yard or along a fence. See also [banner printing in Hai Phong](/in-bat-hai-phong).' },
        { ten: 'New faces for old signs, sign repairs', moTa: 'If the frame is still solid, we replace only the banner or the face. Send a photo of the sign as it is now so we can look first.' },
      ],
    },
    {
      kind: 'chu',
      title: 'The three sign types we make most',
      paragraphs: [
        'A banner sign is a printed banner stretched over a steel frame. A raised-letter sign has letters, an aluminium composite panel and a frame behind it. A lightbox adds rows of LEDs inside the box, shining through the face.',
        'Before you choose, answer three questions: how long will it stay up, does it need to be lit at night, and will the wording change often? Our article on [types of outdoor signs](/thi-cong-bien-hieu-an-duong) compares each type in detail, including how each one is repaired.',
      ],
      image: { src: '/anh/so-do-ba-loai-bien-en.webp', alt: 'Drawing of three sign types, each split into layers: banner on a steel frame, raised letters on alu, and a lightbox', caption: 'Three sign types in layers: banner on a steel frame, raised letters on alu, lightbox' },
    },
    {
      kind: 'anh',
      title: 'One street, three sign types, by day and after dark',
      intro: 'We built the three sign types at the same 4.3 × 1.1 m size on one street in 3D so you can compare before choosing. The wording on the signs is a trade, not a real shop.',
      photos: ANH_BIEN_3D,
    },
    {
      kind: 'chu',
      title: 'After dark, each sign type lights up differently',
      paragraphs: [
        'A banner sign does not light itself. To keep it readable at night, floodlights go on arms above it and shine back onto the face. Lights set too close leave bright and dark patches, so the arms must reach out far enough.',
        'With lit raised letters, only the letters glow and the face drops back. It looks neat and suits a short name with few words.',
        'A lightbox lights the whole face evenly, so small text stays readable. Shops open into the evening, pharmacies and eateries often choose it. A double-sided projecting box sits at a right angle to the wall so people walking along the street see it from a distance.',
      ],
    },
    {
      kind: 'chu',
      title: 'A front elevation with dimensions',
      paragraphs: [
        'The perspective view shows whether the sign looks right. The front elevation shows whether it fits: how wide and tall the sign is, how far its lower edge sits above the ground, and whether it covers the window above.',
        'We build the model from the measurements of your shopfront, so both views come from one model and the figures match the perspective. The fitter takes this drawing on site and measures again before cutting the frame.',
      ],
      image: { src: '/anh/mat-dung-3d-ba-loai-bien-co-kich-thuoc.webp', alt: '3D front elevation of three shopfronts with dimension lines: each sign 4.30 × 1.10 m, lower edge 3.35 m above the ground, each building 4.60 m wide', caption: '3D front elevation, dimensions in metres (labels in Vietnamese). This is a sample street, not a real job.' },
    },
    {
      kind: 'anh',
      title: 'Mock-ups we send before making anything',
      intro: 'Changing a sign after it is made costs money. So we place the design on a photo of the exact spot. You check the wording and the colours, and see how it looks when lit.',
      photos: ANH_DUYET_BIEN,
    },
    {
      kind: 'bang',
      title: 'What to send for a sign quote',
      intro: 'Send these four things and we can quote in one reply, without asking you again and again.',
      table: {
        head: ['Send us', 'How', 'What it is for'],
        rows: [
          ['A photo of the front', 'Taken straight on from across the road, plus one close-up of the spot', 'To make the mock-up and to check the wall and the power lines'],
          ['Measurements', 'Width and height of the spot, in metres. If it is high up, let our installers measure', 'To work out the size of the sign and the frame'],
          ['The wording', 'Typed as a message: what you sell, the name, phone number and address', 'To avoid spelling mistakes and wrong numbers'],
          ['Logo or current design', 'The original file, or the clearest photo you have', 'To match the colours and the typeface'],
        ],
      },
      ghiChu: 'If the sign is high up, please do not climb to measure it. Tell us, and our installers will come to look and measure.',
    },
    {
      kind: 'buoc',
      title: 'The steps for one sign',
      steps: [
        { title: 'Look at the spot', text: 'We study the photo, measure, check that the wall can take screws and see where the power lines run.' },
        { title: 'Make the mock-up', text: 'We place the design on the real photo. You check the name, phone number and address, then confirm.' },
        { title: 'Quote each part', text: 'Frame, face, letters, lights and fitting are listed on separate lines.' },
        { title: 'Make and install', text: 'Our installers book a day, fit the sign, test the lights and clear up.' },
      ],
    },
    {
      kind: 'anh',
      title: 'Signs, lettering and banners we have installed',
      photos: ANH_BIEN_DA_LAM,
    },
  ],
  faqs: [
    { question: 'Where do you install signs?', answer: 'Our shop is at 296 Dang Cuong, An Duong, Hai Phong. We regularly work in the An Duong, An Hai, An Phong and Hong An wards. For places further away in Hai Phong, we check the distance and then book a day.' },
    { question: 'Can you make a sign if I have no design?', answer: 'Yes. Send a photo of the front of your building, the wording and your logo if you have one. We draw a design and place it on the photo for you to look at first.' },
    { question: 'My old sign still has its frame. Can you replace only the face?', answer: 'Yes, if the steel frame is still solid and the welds have not rusted. Send a photo of the sign as it is now and the new wording. Our installers check the frame before we quote.' },
    { question: 'What does a sign quote include?', answer: 'The quote lists the frame, the face, the letters, the lights, transport and fitting. Anything that is not included is stated in the quote.' },
    { question: 'Do I need a permit to put up an advertising sign?', answer: 'It depends on the type and size of the sign. Read [what to know before hanging banners and signs in Hai Phong](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet), then ask your ward office or the Department of Culture, Sports and Tourism before you order.' },
    { question: 'Can offices and schools get an invoice?', answer: "Yes. Tell us your organisation's name and the documents you need at the start, so we can prepare all the paperwork." },
  ],
  band: { title: 'Need a shop sign or an advertising sign in An Duong?', text: 'Send a photo of the front and your wording on Zalo 0966.228.133.' },
};
