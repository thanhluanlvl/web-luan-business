import { ANH_DUYET_BIEN, ANH_IN_AN } from '../anhViec.js';

/*
 * Bản tiếng Anh của trang Làm biển quảng cáo, decal, in ấn tại Hải Phòng (src/data/dich-vu/decal-bien-in-an.js).
 * Sửa bảng loại biển, bảng decal, câu hỏi ở bản tiếng Việt thì sửa cả ở đây.
 */
export default {
  slug: 'dich-vu-in-an-quang-cao-an-duong',
  updated: '2026-12-28',
  crumb: 'Signs, decals, printing',
  linhVuc: 'in-bat',
  vung: 'hai-phong',
  tenDichVu: 'Signs, decals and printing in Hai Phong',
  tomTat: 'Aluminium composite signs, raised letters, lightboxes, banner signs on steel frames, decals for glass and vehicles, invitations, envelopes and document folders.',
  metaTitle: 'Shop signs, decals and printing in An Duong, Hai Phong',
  metaDescription: 'Shop signs, banners and decals in An Duong and across Hai Phong: aluminium panels, raised letters, lightboxes, invitations. You approve a photo mock-up first.',
  title: 'Shop signs, decals and banner printing in An\u00a0Duong, Hai\u00a0Phong',
  lead: 'Our shop is in An Duong and takes work from all over Hai Phong. We make shopfront signs, room signs for offices, banners and glass decals, and we print invitations, envelopes and document folders. We place the design on a photo of the actual spot, at the correct size. Work starts only when you have approved it.',
  image: '/anh/decal-phong-tu-van-hoc-duong.webp',
  imageAlt: 'Wall decals that we printed and fitted in a school counselling room',
  baiViet: ['lam-bien-quang-cao-cua-hang-an-duong', 'thi-cong-bien-hieu-an-duong', 'in-decal-an-duong', 'chon-vat-lieu-in-bat-decal-ngoai-troi', 'treo-bang-ron-bien-quang-cao-hai-phong-can-biet'],
  blocks: [
    { kind: 'anh', title: 'Some of our work', photos: ANH_IN_AN },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'Signs, decals and printed items we make',
      items: [
        { ten: 'Advertising signs and shop signs', moTa: 'Banner signs on steel frames, aluminium composite panels (alu), raised letters, lightboxes and projecting signs. We look at a photo of your shopfront, measure up, then make a mock-up.', to: '/lam-bien-quang-cao-cua-hang-an-duong' },
        { ten: 'Banners and hall backdrops', moTa: 'Gate banners, stage backdrops and display panels on steel frames. Send the wording and the size, and we draw a layout for you to look at first.', to: '/in-bat-hai-phong' },
        { ten: 'Room signs, direction signs and rules boards', moTa: 'For offices and schools: job-title signs, name plates, boards listing the rules, and ID badges. The whole set shares one typeface and one colour.' },
        { ten: 'Decals for glass and vehicles', moTa: "Frosted film for privacy, cut letters for glass doors, and your organisation's name and phone number on both sides of a vehicle. We draw the design to the real size of each pane and leave space for the handle.", to: '/in-decal-an-duong' },
        { ten: 'Banner stands for entrances and lobbies', moTa: 'Called standees in Vietnam, usually 0.8 × 1.6 m or 0.8 × 1.8 m. Put one in front of a shop, at a welcome desk or at the entrance to a hall. Bring it indoors when the wind is strong.' },
        { ten: 'Labels and stickers cut to shape', moTa: 'Stickers for boxes and bottles, and warranty seals. Send the size and a photo of the product they go on.' },
        { ten: 'Invitations, award certificates, envelopes and folders', moTa: "Printed to your organisation's own template or to a new design. If you have last year's version, send a photo and we'll make the new one match.", to: '/in-phong-bi-kep-file-thiep-cuoi-an-duong' },
        { ten: 'Commemorative frames, plaques and gift bags', moTa: 'Photo frames, desk plaques and paper bags with your logo, for ceremonies, end-of-year events and gifts for guests.' },
      ],
    },
    {
      kind: 'bang',
      title: 'Which sign suits which shopfront',
      intro: 'Before you choose, answer three questions: how long it will be up, whether it has to be lit in the evening, and whether the wording changes often.',
      table: {
        head: ['Type of sign', 'Best for', 'Know before you order'],
        rows: [
          ['Banner on a steel frame', 'A new business, rented premises, wording that may still change', 'Later you replace only the banner and keep the frame. In the evening it needs a light shining on it from outside'],
          ['Aluminium composite panel (alu) with raised letters', 'A long stay at one address, a tidy shopfront', 'To change the name, the letters have to come off, and the old fixing holes tend to show'],
          ['Lightbox', 'Evening trade, streets with few street lamps', 'Ask where the access cover is, so that the power supply can be replaced later'],
          ['Projecting sign', 'A building right beside the traffic', 'It sticks out from the front of the building, so you must ask the ward office (the local authority) first'],
        ],
      },
      ghiChu: '[Types of outdoor signs](/thi-cong-bien-hieu-an-duong) compares them in detail and explains how to read a quotation. The steps for measuring, mock-ups and fitting are on our [sign making and installation](/thi-cong-bien-hieu-bien-quang-cao-an-duong) page.',
    },
    {
      kind: 'bang',
      title: 'Where decals work and what to avoid',
      table: {
        head: ['Surface', 'What works', 'What to avoid'],
        rows: [
          ['Glass doors and partitions', 'Decals, cut letters', 'Applying them while there is still dust or finger grease on the glass'],
          ['Painted walls indoors', 'A decal, if the wall is flat and dry and the paint is sound. If it will be changed often, a banner or a printed plastic panel', 'Damp walls and chalky paint. Peeling a decal off often pulls paint away with it'],
          ['Outdoor walls', 'A framed banner, an aluminium composite sign', 'Decals on rough or damp walls'],
          ['Vehicle bodywork', 'Vehicle decals, cut letters', 'Sticking over rubber seals and door gaps'],
          ['Desks, counters, acrylic (mica)', 'Decals with a gloss laminate, cut letters', 'Places that are often wiped with alcohol or oil'],
        ],
      },
    },
    {
      kind: 'anh',
      title: 'Mock-ups sent to customers for approval',
      intro: "Changing a sign after it has been made costs money. So we place the design on a photo of the spot and show you how it looks in daylight and with the lights on. We cut the letters only when you're happy with it.",
      photos: ANH_DUYET_BIEN,
    },
    {
      kind: 'buoc',
      title: 'How to order a sign or a decal',
      steps: [
        { title: 'Send photos and sizes', text: 'Photos of where it will be stuck or hung, the size of each piece, the wording and the original logo file.' },
        { title: 'Choose the material', text: 'Our quotation clearly states the type of decal or sign, and what is included for the frame and the installation.' },
        { title: 'Approve the layout', text: 'Check the name, phone number and address on a layout drawn to size.' },
        { title: 'Printing and installation', text: 'You collect small items from our shop. For signs and decals that need an installer, we agree a date to come and fit them.' },
      ],
    },
  ],
  faqs: [
    { question: 'Can a decal go on a painted wall?', answer: 'Yes, if the wall is flat and dry and the paint is still sound. Peeling a decal off often pulls paint away with it. Where you expect to change it regularly, use a banner or a printed plastic panel, which comes down easily.' },
    { question: 'Can you make a sign or decal if I have no design yet?', answer: 'Yes. Send the wording, logo, pictures and size. We draw a layout and send it for you to approve before we print.' },
    { question: 'Do you take small print orders?', answer: 'Yes. One decal or a few dozen invitations is fine. You collect small items from our shop.' },
    { question: 'Can I keep the old frame and change only the banner?', answer: "Yes, if the steel frame is still rigid and the welds have not rusted. Send a photo of the sign as it hangs now, the size of the frame measured on every side, and the new wording. If the sign is high up, don't climb up to measure it yourself. Let our installers come and look." },
    { question: 'What does a sign quotation cover?', answer: 'It says clearly whether the frame, the face, the letters, the lights, transport and installation are included. That way you can compare it with one from somewhere else.' },
    { question: 'Do I need a permit for an advertising sign?', answer: 'It depends on the type of sign and its size. Some only have to follow the rules, while others need paperwork done before they are installed. Read [banner and sign rules in Hai Phong](/treo-bang-ron-bien-quang-cao-hai-phong-can-biet), then ask the Department of Culture, Sports and Tourism or the ward office before you order.' },
    { question: 'Which areas do you cover?', answer: 'We make signs, decals and printed items for customers anywhere in Hai Phong. For work that needs an installer on site, we look at the distance and then agree a date.' },
    { question: 'Do you issue invoices for offices and schools?', answer: "Yes. Right at the start, tell us your organisation's name and which documents you need, so that we can prepare all the paperwork." },
  ],
  band: { title: 'Ordering a sign, a decal or a set of invitations', text: 'Send a photo and the size to Zalo 0966.228.133. Zalo is Vietnam\'s most used messaging app.' },
};
