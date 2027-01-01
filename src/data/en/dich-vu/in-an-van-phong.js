/*
 * Bản tiếng Anh của trang In phong bì, kẹp file, thiệp cưới, nhãn vở, in tài liệu tại An Dương (src/data/dich-vu/in-an-van-phong.js).
 * Sửa bảng khổ, bảng gửi gì, các bước, câu hỏi ở bản tiếng Việt thì sửa cả ở đây.
 */
const A = (ten) => `/anh/${ten}.webp`;

const ANH_IN_GIAY = [
  { src: A('phong-bi-in-theo-mau-co-quan'), wide: true, alt: 'White envelopes printed with an office name in blue, on a wooden desk next to a pen', caption: "Envelopes printed with an office name, matched to the customer's current design" },
  { src: A('bia-kep-ho-so-truong-hoc'), alt: 'A stack of blue document folders printed with a school name and emblem', caption: 'Folders printed with a school name and emblem' },
  { src: A('minh-hoa-phong-bi-kep-file-tai-lieu'), wide: true, alt: 'Illustration: two open blue folders, a stack of white envelopes, a spiral-bound booklet and a glued booklet on a wooden desk', caption: 'Illustration: folders, envelopes and bound documents as one set' },
  { src: A('minh-hoa-thiep-cuoi-do-nhu-vang'), alt: 'Illustration: deep red wedding cards with gold lotus patterns, a cream inner sheet and a matching envelope', caption: 'Illustration: wedding card, inner sheet and matching envelope' },
  { src: A('minh-hoa-nhan-vo-hoc-sinh'), alt: 'Illustration: a sheet of ten name labels with animal pictures, three notebooks with labels on and some coloured pencils', caption: 'Illustration: a sheet of name labels and labelled notebooks' },
];

export default {
  slug: 'in-phong-bi-kep-file-thiep-cuoi-an-duong',
  crumb: 'Envelopes, folders, wedding cards',
  linhVuc: 'in-bat',
  vung: 'tai-tiem',
  tenDichVu: 'Envelope, folder, wedding card, name label and document printing in An Duong',
  tomTat: 'Envelopes with your organisation name, document folders, wedding invitations, name labels for school notebooks, invitations, document printing, copying and binding.',
  metaTitle: 'Envelopes, folders, wedding cards, labels in An Duong',
  metaDescription: 'Envelopes, document folders, wedding cards, notebook name labels and document printing in An Duong, Hai Phong. Send your design on Zalo and approve a proof first.',
  title: 'Envelopes, folders, wedding cards, name labels and document printing in An\u00a0Duong',
  lead: 'Our shop is at 296 Dang Cuong, An Duong, Hai Phong. We print envelopes and document folders for offices and companies, wedding invitations and name labels for school notebooks. We also print, copy and bind documents. Send your design on Zalo, we set the text and send back a proof.',
  image: '/anh/phong-bi-in-theo-mau-co-quan.webp',
  imageAlt: 'White envelopes printed with an office name in blue, on a wooden desk next to a pen',
  baiViet: ['in-decal-an-duong', 'gui-file-in-bat-khong-vo-hinh', 'mau-ho-so-nang-luc-cong-ty-hai-phong'],
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'What we print',
      items: [
        { ten: 'Envelopes', moTa: "Envelopes printed with the name of your office or company, and the sender's name and job title. One colour or full colour. We can match the design you use now." },
        { ten: 'Document folders', moTa: 'A4 and A5 folders with one inside pocket, on thick card with a matt finish, printed with your logo and name. For conferences, congresses and documents sent to customers.' },
        { ten: 'Wedding invitations', moTa: 'Send the names of the bride and groom, the date and time, and the venue. We set the text on the card design and send a picture for both families to check.' },
        { ten: 'Name labels for school notebooks', moTa: "Labels printed with each child's name, class and school. Send the class list and we print one sheet of labels for each child." },
        { ten: 'Document printing, copying and binding', moTa: 'Printed from a file or copied from paper, single-sided or double-sided, black and white or colour. We bind the spine and add a cover and a clear front sheet.' },
        { ten: 'Invitations, certificates, name badges and desk name plates', moTa: "Printed to your organisation's template, with each person's name filled in from the list you send." },
        { ten: 'Product labels and stickers', moTa: 'Stickers for boxes and bottles, and stickers cut to shape. See also our article on [decal printing in An Duong](/in-decal-an-duong).' },
        { ten: 'Banquet menus, slips and forms', moTa: 'Table menus for banquets, receipts, delivery notes and the everyday forms a shop uses.' },
      ],
    },
    { kind: 'anh', title: 'Envelopes and folders we have printed, with illustrations of other items', photos: ANH_IN_GIAY },
    {
      kind: 'bang',
      title: 'Envelope and folder sizes we print most',
      intro: 'These sizes come from our own job records. If you need another size, send the measurements. We will check whether we can make it and reply.',
      table: {
        head: ['Item', 'Usual size', 'Often used for'],
        rows: [
          ['Small envelope', '19 × 11 cm', 'Invitations, letters folded in three, condolence envelopes'],
          ['Long envelope', '22 × 12 cm', 'A4 paper folded in three, official letters'],
          ['A5 envelope', '17 × 23 cm', 'A4 paper folded in half, thin documents'],
          ['A4 folder', 'Holds A4 sheets, one inside pocket', 'Conference papers, documents sent to customers'],
          ['A5 folder', 'Holds A5 sheets, one inside pocket', 'Invitations, programmes, delegate badges'],
        ],
      },
      ghiChu: 'Full-colour envelopes and folders take longer to make than one-colour envelopes. We accept small quantities, but please order well before the day you need them.',
    },
    {
      kind: 'bang',
      title: 'What to send for each item',
      table: {
        head: ['Item', 'Send us', 'Check carefully before printing'],
        rows: [
          ['Envelopes', 'A photo of your current envelope, or the organisation name, address, phone number and logo', 'Organisation name, the new address after the ward mergers, phone number'],
          ['Folders', 'The original logo, the organisation name, the event name if any, and the quantity', 'Year, event name, background colour'],
          ['Wedding invitations', 'Names of both families, the bride and groom, date and time, venue, and a card design you like', 'Solar and lunar dates, day of the week, time, full names'],
          ['Notebook name labels', 'A typed list of names, class, school and school year', 'Vietnamese accent marks in names, class names'],
          ['Documents', 'A PDF file or the paper original, number of sets, single-sided or double-sided, bound or not', 'Page order, which pages are in colour'],
        ],
      },
      ghiChu: 'Please type lists of names and send them as text. A photo of a handwritten list makes accent marks easy to misread.',
    },
    {
      kind: 'chu',
      title: 'Wedding cards: check carefully before you confirm',
      paragraphs: [
        'One wrong word on a wedding card means reprinting the whole batch. We set your text on the design you choose and send a picture, so both families can read it before you confirm.',
        'The usual mistakes are a solar date that does not match the lunar date, a weekday that does not match the date, and the middle names of the parents. The two families often print two versions with different names and venues, so send both.',
        'Order a few cards more than your guest list, so a spoiled one can be replaced.',
      ],
      image: { src: '/anh/minh-hoa-thiep-cuoi-do-nhu-vang.webp', alt: 'Illustration: deep red wedding cards with gold lotus patterns and a blank cream inner sheet', caption: 'Illustration. We send real card designs on Zalo when you ask.' },
    },
    {
      kind: 'chu',
      title: 'Name labels for a whole class',
      paragraphs: [
        'Name labels come printed with the name, class, school and school year. Each child gets a sheet of labels to peel and stick on notebooks, books and pencil cases.',
        'The teacher or the parents\' group sends the class list, typed in Zalo or as an Excel file. Check Vietnamese tone marks on the proof, because that is where mistakes happen most.',
        'Tell us at the start whether the class shares one label style or each child picks a picture, so we can lay out everything in one go.',
      ],
      image: { src: '/anh/minh-hoa-nhan-vo-hoc-sinh.webp', alt: 'Illustration: a sheet of ten name labels with animal pictures and three labelled notebooks', caption: 'Illustration: one sheet of labels per child, ready to peel and stick' },
    },
    {
      kind: 'chu',
      title: 'Printing, copying and binding documents',
      paragraphs: [
        'A PDF prints page for page. A Word file can reflow on another computer, so we check the page count with you before printing.',
        'Tell us four things: how many sets, single or double sided, which pages are in colour, and whether you want binding. For meeting papers and files for an office, we add a cover and a clear sheet.',
        'If you bring paper originals to copy, take the staples out first and keep creased sheets apart. If the back of a double-sided print comes out upside down, see [double-sided printing upside down](/in-2-mat-bi-nguoc).',
      ],
      image: { src: '/anh/minh-hoa-phong-bi-kep-file-tai-lieu.webp', alt: 'Illustration: a spiral-bound booklet, a glued booklet, folders and envelopes on a wooden desk', caption: 'Illustration: bound documents with matching folders and envelopes' },
    },
    {
      kind: 'buoc',
      title: 'How to order',
      steps: [
        { title: 'Send the design and quantity', text: 'Message us on Zalo or bring a sample to the shop. Tell us the day you need it.' },
        { title: 'Check the proof', text: 'We send a picture of the proof. Check every word and every number.' },
        { title: 'Confirm, then we print', text: 'We print only after you confirm. Once it is printed, the text cannot be changed.' },
        { title: 'Collect', text: 'Collect small orders at the shop. For office orders and large orders, we arrange a delivery day.' },
      ],
      mau: {
        dan: 'Copy this message, fill in the brackets and send it to us on Zalo:',
        tin: 'Hello, I need to print [envelopes / folders / wedding invitations / name labels / documents], quantity [number], needed by [date]. I will send the design and the text in the next message.',
      },
    },
  ],
  faqs: [
    { question: 'Do you accept small orders?', answer: 'Yes. A few dozen envelopes, one set of name labels or one set of documents is fine. Please collect small orders at the shop.' },
    { question: 'What if I have no design file?', answer: 'Send a photo of the design you use now or one you like, with the wording. We rebuild it and send you a proof.' },
    { question: 'What should I check on a wedding invitation?', answer: 'Check the full names, that the solar date matches the lunar date, the day of the week, the time and the address of the venue. Let both families see the proof before you confirm.' },
    { question: "Can you print each child's name on the labels?", answer: 'Yes. Send the list of names, class and school. Each child gets a printed sheet of labels, ready to peel and stick.' },
    { question: 'Can I send a document file on Zalo for printing?', answer: 'Yes. A PDF keeps the pages exactly as they are. With a Word file, tell us the paper size and whether it is single-sided or double-sided, so we can check the pages before printing.' },
    { question: 'Can offices and schools get an invoice?', answer: "Yes. Tell us your organisation's name and the documents you need at the start, so we can prepare all the paperwork." },
    { question: 'Where is the shop and when is it open?', answer: 'The shop is at 296 Dang Cuong, An Duong, Hai Phong, by Dang Cuong market. Opening hours are on the [contact page](/lien-he).' },
  ],
  band: { title: 'Need envelopes, folders, wedding cards or name labels?', text: 'Send your design and quantity on Zalo 0966.228.133.' },
};
