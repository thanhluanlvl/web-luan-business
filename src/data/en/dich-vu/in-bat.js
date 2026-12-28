import { ANH_DUYET_BAT, ANH_IN_BAT } from '../anhViec.js';

/*
 * Bản tiếng Anh của trang In bạt quảng cáo tại Hải Phòng (src/data/dich-vu/in-bat.js).
 * Sửa khổ bạt, loại bạt, câu hỏi ở bản tiếng Việt thì sửa cả ở đây.
 */
export default {
  slug: 'in-bat-hai-phong',
  updated: '2026-12-28',
  crumb: 'Banner printing',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'Banner printing in Hai Phong',
  tomTat: 'Banners for gates, fences and shop openings. Conference backdrops, display panels, box displays and festival booths. We draw the layout, you approve it, then we print and install.',
  metaTitle: 'Banner printing in Hai Phong: backdrops and display panels',
  metaDescription: 'Banner printing in Hai Phong: gate banners, backdrops, framed panels, box displays and booths. You approve a layout or 3D rendering, then we print and install.',
  title: 'Banner printing in Hai\u00a0Phong',
  lead: "We make gate and fence banners, conference backdrops, display panels, box displays and festival booths for customers anywhere in Hai Phong. Our banner printing shop is at 296 Đặng Cương, An Dương, Hải Phòng. On Zalo, Vietnam's most used messaging app, send us the wording and a photo of the place where the banner will hang. We print only after you approve the layout.",
  image: '/anh/bang-ron-cong-nha-van-hoa.webp',
  imageAlt: 'Red banner with yellow lettering stretched over a frame above a community hall gate, with a row of festival flags against a blue sky',
  imagePosition: '40% 50%',
  baiViet: ['trang-tri-tet-cong-ty-co-quan', 'backdrop-tat-nien-cong-ty', 'phong-mung-tho', 'bang-ron-treo-cong-kho-bao-nhieu', 'gui-file-in-bat-khong-vo-hinh', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet', 'in-bat-thi-cong-quang-cao-hai-phong', 'dat-in-bat-tai-hai-phong-qua-zalo'],
  soBai: 9,
  blocks: [
    { kind: 'anh', title: 'Some of our banner work', photos: ANH_IN_BAT },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Types of banners we print',
      items: [
        { ten: 'Gate and fence banners', moTa: 'Welcome messages, Tet (Lunar New Year) greetings, public holidays, shop openings, school admissions. Hung with rope through eyelets, or stretched over a steel frame to keep them flat.', to: '/bang-ron-treo-cong-kho-bao-nhieu' },
        { ten: 'Conference, stage and photo backdrops', moTa: 'Red backdrops with yellow lettering for conferences and congresses. Backdrops for photos, performances and end-of-year ceremonies, laid out to the exact size of the hall.', to: '/phong-hoi-nghi-chon-kho-dan-chu' },
        { ten: 'Display panels and four-sided box displays', moTa: 'Steel-framed panels for a gate or a schoolyard. A box display is a frame wrapped in banner material on all four sides. It stands at the corner of a yard or a pavement and can be read from any direction. Ask the ward office (the local authority) before you put one on the pavement.', to: '/thi-cong-bat-decal-hop-tuyen-truyen-an-duong' },
        { ten: 'Festival booths and tents', moTa: 'Name banners, backdrops and post covers for a whole row of booths. We make a 3D rendering for the organisers to approve first.', to: '/bo-bat-gian-hang-le-hoi' },
        { ten: 'Shopfront and recruitment banners', moTa: 'Framed banners for shops, and tall banners hung on factory walls to recruit workers and drivers.' },
        { ten: 'Decals and banner stands', moTa: 'Decals for glass and vehicles, labels, and banner stands (called standees in Vietnam) for an entrance. There is more on the [signs, decals and printing](/dich-vu-in-an-quang-cao-an-duong) page.' },
      ],
    },
    {
      kind: 'bang',
      title: 'Banner sizes we make most often',
      intro: "These come from our own job book. If you don't know what size to order, start here, then measure the actual place where it will hang.",
      table: {
        head: ['Item', 'Common sizes', 'How to measure'],
        rows: [
          ['Gate banner', '5 to 6 m long, 0.6 to 0.85 m high', 'Measure between the inner edges of the gateposts and send us that figure as it is'],
          ['Meeting-room backdrop', '2.5 × 1.2 m to 3 × 1.8 m', 'Measure the width of the wall or of the existing frame'],
          ['Backdrop for a medium-sized hall, photo backdrop', '4 × 3 m, 4.3 × 3.4 m, 4.8 × 2.5 m', 'Measure the width of the platform or frame, then from floor to ceiling. If both sides are over 3.2 m, it needs a join'],
          ['Backdrop for a large hall or stage', '6 × 3 m, 7 × 3 m, 9 × 3 m', 'Measure the width of the stage and the height up to the beam it hangs from. As long as one side is 3.2 m or less, it prints in one piece'],
          ['Vertical banners for both gateposts', '0.55 × 2.1 m, 0.7 × 2.7 m', 'Measure the width of the face of the post and leave a few centimetres clear on each side'],
          ['Display panel on a boundary wall', 'About 2.35 × 1.8 m', 'Measure the gap between two pillars of the wall'],
          ['Tall hanging banners along a road', '0.6 × 1.6 m, 0.6 × 2.5 m, 0.7 × 2.3 m', 'Tell us how thick the pole is, so we can sew a pocket to fit'],
          ['Four-sided box display', 'Each side about 1 × 1.8 m', 'Measure the frame. The banner material is a few centimetres wider, to cover the steel edges'],
          ['Banner stand (standee)', '0.8 × 1.6 m, 0.8 × 1.8 m', 'Measure the stand you already have'],
          ['Booth name banner', '3 × 0.8 m, 5 × 0.8 m', 'Go by the width of the tent frame'],
        ],
      },
    },
    {
      kind: 'bang',
      title: 'Which banner material to use where',
      intro: "You can tell the materials apart by the back. White is ordinary PVC banner material, sold here as hiflex. Grey is grey-back (bạt đế ghi). Tell us where the banner will hang and for how long, and we'll choose the right type.",
      table: {
        head: ['Where it hangs', 'What to use', 'Why'],
        rows: [
          ['Gates and fences, for a particular occasion', 'Ordinary hiflex', 'It hangs for a few days and comes down again, so this type is enough'],
          ['Halls and meeting rooms', 'Ordinary hiflex', 'There is no sun or rain to stand up to. It only has to be flat and the right size'],
          ['Shopfronts, display panels, large sheets on a steel frame', 'Grey-back material', 'The grey back blocks light, so the frame shows through less when the sun is behind it'],
          ['Face of a lightbox', 'Backlit material (bạt xuyên sáng)', "It spreads the light from inside evenly over the face. Send a photo of the box and the size of the face, and we'll tell you how it can be done"],
        ],
      },
      ghiChu: 'For thickness, the meaning of "bạt 2 da" (two-skin banner) and how to judge a finished print, see [types of banner material](/in-bat-chat-luong-cao-an-duong).',
    },
    {
      kind: 'bang',
      title: 'How a banner hangs decides its edge finish',
      intro: 'Tell us how it will hang before we print, because each method needs a different margin.',
      table: {
        head: ['Finish', 'Best for', 'What to tell us first'],
        rows: [
          ['Folded edge with eyelets, tied with rope', 'Gate and fence banners that hang for a short time', 'Where the ropes tie on each side, and whether there is somewhere to tie both the top edge and the bottom edge'],
          ['Sewn pole pocket', 'Stage backdrops, hanging banners, flags', 'How thick the pole is and which edge it goes through'],
          ['Fixed to an existing frame', 'A new face on an old sign, a backdrop that already has a frame', 'The real size of the frame, measured on every side'],
          ['Stretched over a newly welded frame', 'Display panels, shopfronts, gate banners you want to keep flat', 'Wall-mounted or free-standing, one-sided or two-sided'],
        ],
      },
      ghiChu: "If you're not sure which one to choose, read [eyelets, pole pockets or a frame](/dong-khoen-luon-ong-hay-cang-khung).",
    },
    {
      kind: 'buoc',
      title: 'How a banner order works, from photo to installation',
      steps: [
        { title: 'Send photos and wording', text: 'Take photos of the place from the front and at an angle. Add your measurements exactly as you took them, the text typed out (with all the accents if it is in Vietnamese), the original logo file and the date you need it.' },
        { title: 'We draw the layout to size', text: 'The lettering is arranged at the real size. For tents, decorated gates and large panels we also make a 3D rendering, with a person standing next to the structure to show the scale.' },
        { title: 'You approve it', text: 'Read through the name of the organisation, the dates, the job titles and, on an anniversary banner, the number of years. A mistake is easier to fix on the screen than on the banner.' },
        { title: 'We print and finish the edges', text: 'A set is printed in one run so that the colours match. Then we fold the edges and fit eyelets, or stretch the banner over its frame.' },
        { title: 'Collect it or have it installed', text: 'Collect small orders from 296 Dang Cuong. For large orders, or anything that needs installing, we agree a date to deliver and install it at your place.' },
      ],
    },
    {
      kind: 'anh',
      title: 'See your banner on a photo and correct it before we print',
      intro: 'We place the design on a photo of the place where it will hang. You can judge the size and see whether the lettering is readable, and only then do we print.',
      photos: ANH_DUYET_BAT,
    },
  ],
  faqs: [
    { question: 'Can I order a banner from another part of Hai Phong?', answer: 'Yes. Send the wording and the size to Zalo 0966.228.133 and approve the layout from a picture. You collect small orders from our shop in An Duong. For large orders, or ones that need installing, we agree with you on delivery and on-site installation.' },
    { question: 'What size should a gate banner be?', answer: 'The most common size is 5 to 6 m long and 0.6 to 0.85 m high. Measure the gap between the inner edges of the two gateposts and send us that figure as it is. We work out the allowance for the ropes. For how to measure each type of gate, see [gate banner sizes](/bang-ron-treo-cong-kho-bao-nhieu).' },
    { question: 'How is the price of a banner worked out?', answer: 'By the square metre: width times height, times the number of pieces. A 5 × 0.6 m banner is 3 m², and a 3 × 1.8 m backdrop is 5.4 m². Printing only, printing and stretching over a frame, and making a steel-framed panel are all priced differently, and larger quantities have their own price. How to read a quotation is explained in [what makes up a banner price](/in-bat-gia-re-an-duong).' },
    { question: 'Will you print just one banner?', answer: 'Yes. Send the size and the wording, approve the layout on Zalo, then collect it from 296 Dang Cuong. If you need several pieces for the same occasion, put them all in one message. We print them in one run so that the colours match.' },
    { question: 'How long does a banner last outdoors?', answer: "It depends on how the sun falls on it, the rain and wind, the material and how it is stretched, so we don't promise a figure. A banner that tears early has usually been tied too loosely, and the wind keeps slapping it until it rips at an eyelet. Tell us beforehand whether it will hang for a few days or for a long time, and we'll choose the material and edge finish to suit." },
    { question: 'Can you print a banner if I have no design file?', answer: "Yes. Type out the text, with all the accents if it is in Vietnamese, and send your logo and a photo of last year's banner if you still have one. We lay it out at the right size and send it for you to approve. If the design is elaborate or you want several versions, we'll tell you beforehand whether there is an extra design charge." },
    { question: 'How long does it take to print a banner?', answer: 'It depends on the quantity, and on whether there is a frame or anything to install. Tell us the date you need it in your first message. We look at our schedule and tell you whether it can be ready in time.' },
    { question: 'Do I need permission to hang an advertising banner?', answer: "You must file a notice with the Department of Culture, Sports and Tourism before an advertising banner goes up. There is also a limit on how long it can hang each time. If you're not sure what applies to yours, ask the Department or the ward office before you print. There is more in [banner and sign rules in Hai Phong](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet)." },
    { question: 'Do you issue invoices for offices and schools?', answer: "Yes. Right at the start, tell us your organisation's name and which documents you need, so that we can prepare all the paperwork." },
  ],
  band: { title: 'Ordering a banner, backdrop or display panel', text: 'Message us on Zalo 0966.228.133 with the size and a photo of the place where it will hang. We draw the layout and tell you the cost before we print.' },
};
