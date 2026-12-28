/*
 * Bản tiếng Anh của trang Đồ thể thao, giải bóng đá (src/data/dich-vu/the-thao.js).
 * Cùng ảnh, cùng thứ tự với bản tiếng Việt, thêm bớt ảnh bên đó thì sửa cả ở đây.
 */
const anh = (src, alt) => ({ src, thumb: src.replace('.webp', '-nho.webp'), alt });

const AO = [
  ['/the-thao/trang-phuc-27.webp', 'jade green'],
  ['/the-thao/trang-phuc-28.webp', 'bright blue'],
  ['/the-thao/trang-phuc-29.webp', 'red'],
  ['/the-thao/trang-phuc-30.webp', 'white'],
  ['/the-thao/trang-phuc-32.webp', 'pink'],
  ['/the-thao/trang-phuc-47.webp', 'cream'],
  ['/the-thao/trang-phuc-39.webp', 'sky blue'],
  ['/the-thao/trang-phuc-43.webp', 'pink'],
  ['/the-thao/trang-phuc-44.webp', 'white'],
  ['/the-thao/trang-phuc-45.webp', 'yellow and red'],
  ['/the-thao/trang-phuc-46.webp', 'light purple'],
];
// Môn ghi theo hình khắc trên huy chương; bộ trơn thì để trống
const HUY_CHUONG = [
  ['/the-thao/huy-chuong-01.webp'],
  ['/the-thao/huy-chuong-02.webp'],
  ['/the-thao/huy-chuong-03.webp', 'football'],
  ['/the-thao/huy-chuong-05.webp'],
  ['/the-thao/huy-chuong-06.webp'],
  ['/the-thao/huy-chuong-07.webp'],
  ['/the-thao/huy-chuong-08.webp'],
  ['/the-thao/huy-chuong-10.webp'],
  ['/the-thao/huy-chuong-11.webp'],
  ['/the-thao/huy-chuong-12.webp'],
  ['/the-thao/huy-chuong-13.webp'],
  ['/the-thao/huy-chuong-14.webp', 'swimming'],
  ['/the-thao/huy-chuong-15.webp'],
  ['/the-thao/huy-chuong-16.webp', 'football'],
  ['/the-thao/huy-chuong-18.webp', 'running'],
  ['/the-thao/huy-chuong-19.webp', 'basketball'],
  ['/the-thao/huy-chuong-23.webp', 'badminton'],
  ['/the-thao/huy-chuong-24.webp', 'pickleball'],
  ['/the-thao/huy-chuong-25.webp', 'pickleball'],
  ['/the-thao/huy-chuong-26.webp', 'pickleball'],
];
const CUP = [
  '/the-thao/cup-01.webp',
  '/the-thao/cup-02.webp',
  '/the-thao/cup-03.webp',
  '/the-thao/cup-04.webp',
  '/the-thao/cup-05.webp',
  '/the-thao/cup-06.webp',
  '/the-thao/cup-09.webp',
  '/the-thao/cup-10.webp',
  '/the-thao/cup-14.webp',
  '/the-thao/cup-15.webp',
];

export default {
  slug: 'do-the-thao-giai-bong-da',
  updated: '2026-12-28',
  crumb: 'Football tournament supplies',
  linhVuc: 'in-bat',
  vung: 'tai-tiem',
  tenDichVu: 'Football shirt printing, trophies and medals in An Duong, Hai Phong',
  tomTat: 'Match shirts with printed names and numbers, plus trophies, medals, souvenir pennants, banners and opening-ceremony backdrops.',
  metaTitle: 'Football kits, trophies and medals in An Duong, Hai Phong',
  metaDescription: 'Football kits printed with names and numbers in An Duong, Hai Phong, plus balls, trophies, medals, pennants and banners for amateur events. Zalo 0966.228.133.',
  title: 'Football kits, trophies and medals for tournaments in An\u00a0Duong, Hai\u00a0Phong',
  lead: 'We supply amateur tournaments run by offices, schools and neighbourhood groups in An Duong, Hai Phong. You can order match shirts printed with names and numbers, balls, trophies, medals, souvenir pennants, banners and a backdrop for the opening ceremony. The organisers have only one shop to deal with.',
  image: '/the-thao/huy-chuong-06.webp',
  imageAlt: 'Bronze, silver and gold medals on red, green and blue ribbons, with a blank space for the name of the tournament',
  soBai: 3,
  blocks: [
    {
      kind: 'mau',
      title: 'Choose your kit, medal and trophy designs',
      intro: "Click or tap a picture to enlarge it. When you find one you like, take a screenshot and send it to Zalo 0966.228.133 to ask about stock, quantity and price. Zalo is Vietnam's most used messaging app.",
      groups: [
        {
          id: 'trang-phuc',
          title: 'Kits',
          ratio: '1',
          description: 'Football shirts and shorts in a range of designs and colours, sizes S to 3XL. Names, numbers and the team logo are printed from your list.',
          images: AO.map(([src, mau]) => anh(src, `Football kit in ${mau}`)),
        },
        {
          id: 'huy-chuong',
          title: 'Medals',
          ratio: '1',
          description: 'Sets of gold, silver and bronze medals in various shapes, with the name of the tournament on a sticker or engraved.',
          images: HUY_CHUONG.map(([src, mon], i) => anh(src, mon ? `Set of ${mon} medals in gold, silver and bronze, design ${i + 1}` : `Set of medals in gold, silver and bronze, design ${i + 1}`)),
        },
        {
          id: 'cup',
          title: 'Trophies',
          ratio: '3 / 4',
          description: 'Gold-coloured and silver-coloured trophies in several sizes, for the champions, the runners-up and individual awards.',
          images: CUP.map((src, i) => anh(src, `Sports trophy, design ${i + 1}`)),
        },
      ],
    },
    {
      kind: 'viec',
      title: 'What a football tournament needs',
      items: [
        { ten: 'Playing kit', moTa: 'Shirts and shorts, socks, boots, goalkeeper gloves, and footballs in size 4 and size 5. We send you a size chart by height and weight on Zalo.' },
        { ten: 'Awards', moTa: 'Trophies, medals, souvenir pennants, prize boards, and awards for the top scorer, the best goalkeeper and the best player.' },
        { ten: 'Opening ceremony decorations', moTa: 'Banners, a stage backdrop and team name boards, all printed in the same colour with the same tournament name. To order banners, see the [banner printing page](/in-bat-hai-phong).' },
      ],
    },
    {
      kind: 'buoc',
      title: 'Getting everything ready for the tournament',
      steps: [
        { title: 'Send the tournament details', text: 'The name of the tournament, the number of teams, the number of players in each team and the opening date.' },
        { title: 'Pick the designs', text: 'The shirt colour for each team, the type of ball, the trophies, medals and pennants.' },
        { title: 'Approve the text', text: 'Check the list of names, shirt numbers, sizes and logos, and the wording on the pennants and backdrop, before we print.' },
        { title: 'Count and hand over', text: 'We count everything team by team and check it against the list before handing it over.' },
      ],
    },
  ],
  faqs: [
    { question: "Do you print players' names and numbers on the shirts?", answer: 'Yes. Send us the name, number and size for each player. We send back a proof for you to approve before we print.' },
    { question: 'How much do kits, trophies and medals cost?', answer: 'It depends on the design, the quantity and what has to be printed on them. Send the design you have chosen and the quantity to Zalo 0966.228.133 for a quotation.' },
    { question: 'Can you put the tournament name on pennants, banners and backdrops?', answer: "Yes. We design and print souvenir pennants, banners, stage backdrops and prize boards with the tournament name and the organisers' logo and colours." },
    { question: 'How far ahead should we order?', answer: 'The earlier you order, the easier it is to get every colour and size. Tell us the opening date in your first message. We check the stock and tell you whether it can be ready in time.' },
    { question: 'Where do we collect the order?', answer: 'At 296 Đặng Cương, An Dương, Hải Phòng. For a big tournament with many teams and many boxes, we agree a delivery date with you.' },
    { question: 'Do you issue invoices for offices and schools?', answer: "Yes. Right at the start, tell us your organisation's name and which documents you need, so that we can prepare all the paperwork." },
  ],
  band: { title: 'Planning a football tournament', text: 'On Zalo, send us the tournament name, the number of teams and the opening date. We draw up a list of everything that has to be ready.' },
};
