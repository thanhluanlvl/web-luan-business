const VAN_TAI = '/bai-viet/mau-ho-so-nang-luc-cong-ty-van-tai';
const NEN_MONG = '/bai-viet/mau-ho-so-nang-luc-cong-ty-hai-phong';

/*
 * Bản tiếng Anh của trang Thiết kế hồ sơ năng lực tại Hải Phòng (src/data/dich-vu/ho-so-nang-luc.js).
 * Giá thiết kế, giá in lấy đúng theo bản tiếng Việt, bên đó đổi thì đổi cả ở đây.
 */
export default {
  slug: 'thiet-ke-ho-so-nang-luc',
  updated: '2026-12-28',
  crumb: 'Company profile design',
  linhVuc: 'ho-so-nang-luc',
  vung: 'hai-phong',
  tenDichVu: 'Company profile design in Hai Phong',
  tomTat: 'Designed around your industry, sent to you as a preview, then printed in colour and bound at our shop.',
  metaTitle: 'Company profile design in Hai Phong, printed and bound',
  metaDescription: 'Company profile design in Hai Phong, plus brochures and catalogues. Pages designed for your industry, a preview to approve, then colour printing and binding.',
  title: 'Company profile design in Hai\u00a0Phong',
  lead: 'Send us the licences, project list, photos and figures you already have. We turn them into an easy-to-read company profile (hồ sơ năng lực) and send you a preview. Once you approve it, we print it in colour and bind it.',
  image: '/anh/ho-so-nang-luc-mau.webp',
  imageAlt: 'Sample company profile for a transport business, designed by us, with three pages shown side by side',
  blocks: [
    {
      kind: 'mau',
      title: 'Company profile samples by industry',
      intro: 'Click or tap a page to enlarge it. The company names and figures in the samples are made up. A real profile is designed for one company, around its industry, colours and logo.',
      groups: [
        {
          id: 'van-tai',
          title: 'Transport',
          ratio: '1131 / 1600',
          description: 'Each page is a kilometre stone along the road: the cover, the introduction, the fleet, then the steps of one delivery.',
          images: [
            { src: `${VAN_TAI}/2.webp`, alt: 'Cover of the sample profile for a transport company' },
            { src: `${VAN_TAI}/3.webp`, alt: 'Introduction page, transport sample' },
            { src: `${VAN_TAI}/4.webp`, alt: 'Fleet page, transport sample' },
            { src: `${VAN_TAI}/5.webp`, alt: 'The steps of one delivery, transport sample' },
          ],
        },
        {
          id: 'nen-mong',
          title: 'Foundations and construction',
          ratio: '827 / 1169',
          description: 'A depth scale in the corner of each page takes you deeper underground with every page you turn.',
          images: [
            { src: `${NEN_MONG}/2.webp`, alt: 'Cover of the sample profile for a foundation contractor' },
            { src: `${NEN_MONG}/3.webp`, alt: 'Introduction and key figures page, foundation contractor sample' },
            { src: `${NEN_MONG}/4.webp`, alt: 'Services and equipment page, foundation contractor sample' },
            { src: `${NEN_MONG}/5.webp`, alt: 'Featured projects page, foundation contractor sample' },
          ],
        },
      ],
    },
    {
      kind: 'viec',
      laDichVu: true,
      title: 'What we design and print',
      items: [
        { ten: 'Company profiles', moTa: 'Your line of business, licences, staff, machinery and past projects, in the order a reader needs them. Use one to approach new customers or to accompany a tender. The forms you fill in for a tender must follow the template in the tender package, as explained in [company profiles for tenders](/ho-so-nang-luc-du-thau).' },
        { ten: 'Brochures and catalogues', moTa: 'For presenting products and services. Photos and specifications sit on one grid, in your brand colours.' },
        { ten: 'Graphs and organisation charts', moTa: 'Figures from Excel become graphs you can read at a glance. We redraw your organisation chart so that it is neat.' },
        { ten: 'Colour printing and binding', moTa: 'Printed and bound at 296 Dang Cuong. Order exactly as many copies as you need. We keep the file, so you can print more later.' },
      ],
      ghiChu: "Designing a profile for your company costs 50,000 VND a page, and colour printing 4,000 VND a page. A matt-laminated cover on C300 paper (a thick coated paper) is 15,000 VND. For a long profile or a large number of copies, message us on Zalo (Vietnam's most used messaging app) for a quotation.",
    },
    {
      kind: 'bang',
      title: 'What to send us to get started',
      intro: "Send whatever you have. If something is missing, we'll ask for it.",
      table: {
        head: ['Part of the profile', 'What you send'],
        rows: [
          ['Company details', 'Full name, tax code, address, phone number, and the original logo file if you still have it'],
          ['Legal documents', 'Photos or scans of the business registration certificate, other certificates and any licences specific to your trade'],
          ['Staff and machinery', 'The number of people in each department, a list of machines and vehicles, and real photos of them'],
          ['Past projects and contracts', "A list in Excel or written by hand, with photos. If there are customers you don't want named, tell us beforehand"],
          ['Photos', 'The original pictures, sent on Zalo as files so that they are not compressed and blurred'],
        ],
      },
    },
    {
      kind: 'buoc',
      title: 'Company profile design in four steps',
      steps: [
        { title: 'Send what you already have', text: 'Send it to Zalo 0966.228.133. If you are far away, there is no need to come to the shop.' },
        { title: 'Look at the design', text: 'We lay out the first few pages so that we can agree on the colours and typeface, then do the rest of the booklet.' },
        { title: 'Check every figure', text: 'Go through the names, numbers and photos. We correct whatever is wrong.' },
        { title: 'Print and bind', text: 'We print only after you approve it. The design file is kept, so next time you can print more copies or add new projects.' },
      ],
    },
  ],
  faqs: [
    { question: 'What does HSNL mean?', answer: 'HSNL is short for "hồ sơ năng lực", the Vietnamese for company profile. It is a booklet that presents your line of business, legal documents, staff, equipment and past projects to customers and partners. The capability and experience section of a bid is a different set of documents, covered in [company profiles for tenders](/ho-so-nang-luc-du-thau).' },
    { question: 'How many pages should a company profile have?', answer: 'A new company or a small crew of tradespeople usually needs 8 pages. With a few projects behind you, plan on 12. Companies with many projects and a lot of machinery need 16 to 20. [What goes in a company profile](/ho-so-nang-luc-gom-nhung-gi) goes through it page by page. Send us your documents and we draft a table of contents, then tell you the number of pages before we design anything.' },
    { question: 'Does the number of pages have to be even?', answer: "Yes. If the booklet is stapled through the fold, the total number of pages, including the cover, has to be divisible by 4. Other bindings only need an even number, because we print on both sides. We tell you the page count and the binding before we start designing, so that you don't end up with blank pages." },
    { question: 'Should a company profile be A4 or A5?', answer: 'Both samples at the top of this page are A4 portrait, which clips together neatly with quotations and other paperwork. If you have a lot of wide drawings or diagrams, choose A4 landscape. A5 is handy for giving out by hand, but the tables and photos have to be cut down.' },
    { question: 'Can I see the profile before it is printed?', answer: 'Yes. We send you a preview on Zalo and print only after you approve it.' },
    { question: 'Can I have just the PDF to send by email?', answer: 'Yes. Tell us at the start whether it is for printing or for email. A version for printing needs bleed, the extra strip around the edge that is trimmed off. If you need it printed later, that can be done then.' },
    { question: 'Can you print and bind a file I already have?', answer: 'Yes. Send the PDF on Zalo or bring it to 296 Dang Cuong. We check the number of pages, the bleed and whether any fonts have changed. If something is off, we tell you before printing.' },
    { question: 'Can I order a profile from another part of Hai Phong?', answer: 'Yes. You send the documents and approve the design on Zalo. When it is printed, collect it from the shop or agree with us how to send it.' },
    { question: 'What if we have no good photos?', answer: 'Phone photos are fine as long as there is enough light and you hold the phone straight. We can show you how to photograph vehicles, machines and projects so that they are easy to lay out.' },
    { question: 'Do you issue invoices to companies?', answer: "Yes. Right at the start, tell us your company's name and which documents you need, so that we can prepare all the paperwork." },
  ],
  band: { title: 'A profile for sales visits and partner meetings', text: 'On Zalo, send us the documents you already have. We draft a table of contents and tell you how many pages the profile needs.' },
};
