import { VUNG_AN_DUONG } from './chung.js';

/* Bản tiếng Anh của trang cho thuê máy photocopy tại An Dương (src/data/dich-vu/thue-photocopy.js). Đổi nội dung bản tiếng Việt thì đổi cả ở đây. */
export default {
  slug: 'cho-thue-may-photocopy-an-duong',
  updated: '2026-12-28',
  crumb: 'Photocopier rental',
  linhVuc: 'sua-photocopy',
  vung: 'an-duong',
  tenDichVu: 'Photocopier rental in An Duong, Hai Phong',
  tomTat: 'Machines that print, copy and scan for offices and schools. We choose the machine, install it and connect it to your network. When it shows an error, a technician looks at it.',
  metaTitle: 'Photocopier rental in An Duong, Hai Phong',
  metaDescription: 'Photocopier rental in An Duong, Hai Phong: sized to your print volume, set up on site to print and scan, toner and repairs agreed in writing. Zalo 0966.228.133.',
  title: 'Photocopier rental in An\u00a0Duong, Hai\u00a0Phong',
  lead: "We rent out photocopiers in the four wards of An Duong, An Hai, An Phong and Hong An. Renting suits an office, school or shop that prints and copies steadily but would rather not buy a machine yet. We choose one to match how much you really print, install it at your place and set it up on every computer. When it shows an error, a technician looks at it.",
  image: '/anh/may-photocopy-van-phong.webp',
  imageAlt: 'Multifunction photocopier with a touch screen and papers in its document feeder, in an office',
  baiViet: ['thue-hay-mua-may-photocopy', 'mau-hop-dong-thue-may-photocopy', 'xem-so-dem-may-photocopy', 'cai-may-photocopy-in-qua-mang', 'scan-ricoh-ve-may-tinh', 'cach-dung-may-photocopy-ricoh'],
  blocks: [
    {
      kind: 'viec',
      title: 'What renting a photocopier involves',
      items: [
        { ten: 'A machine that fits how much you print', moTa: 'We ask how many people will use it and roughly how many pages you print a month. We also ask if you need A3, double-sided printing or scanning to a computer. A big machine is a waste if you print very little. A small one breaks down often if you print a lot.' },
        { ten: 'Installation and setup at your place', moTa: 'We connect it to the network, set up printing on each computer and set up scanning to a folder. Then we show people how to use it and run test prints before we leave.' },
        { ten: 'Toner and maintenance terms in writing', moTa: "The rental proposal states clearly who takes care of toner, parts that wear out and cleaning. Nobody has to ask again at the end of the month." },
        { ten: 'If it shows an error, send a photo on Zalo', moTa: "Photograph the error code on the display and send it to 0966.228.133 on Zalo, Vietnam's most used messaging app. Settings and network faults can sometimes be put right remotely. If the fault is inside the machine, a technician comes." },
        { ten: "A copy count taken from the machine's own display", moTa: 'The counter is on the machine itself, where we can both see it. How to read it and do the subtraction is explained below.' },
      ],
    },
    {
      kind: 'chu',
      title: "Who should rent a photocopier, and who doesn't need to yet",
      paragraphs: [
        "Renting is easier to budget for if you print steadily every month and nobody in the office knows how to look after a machine. The same goes for a new office that can't tell yet how much it will print. If you only print a few dozen A4 sheets a week, buying a small laser printer is enough.",
        'If you are still undecided, read the article on [renting or buying a photocopier](/thue-hay-mua-may-photocopy). It shows how to add in the full cost of toner and repairs so that you can compare the two properly.',
        "If you already have a machine and it has broken down, look at [photocopier repair in An Duong](/sua-may-photocopy-an-duong) first. If it can be repaired, you don't need to rent yet.",
      ],
      image: { src: '/anh/may-photocopy-ricoh-goc-phong.webp', alt: 'White Ricoh photocopier in the corner of an office, with its screen off', caption: 'An A3 photocopier needs a corner with some space around it, close to a wall socket and a network cable.' },
    },
    {
      kind: 'buoc',
      title: 'Renting a photocopier in four steps',
      steps: [
        { title: 'Tell us how much you print and where it will stand', text: 'Say how long you want it for, roughly how many pages you print a month, whether you need colour or only black and white, and whether you need scanning. Add a photo of the spot you have in mind.' },
        { title: 'Get our proposal', text: 'It names the machine, the rent and the monthly allowance (định mức), which is the number of copies the rent covers. It also says what we take care of and what you take care of.' },
        { title: 'Installation and test prints', text: 'We bring the machine, connect it to the network, set up each computer and write down the counter reading at handover.' },
        { title: 'A counter reading every month', text: 'The reading at the end of the period minus the reading at the start gives the number of copies made. Copies over the allowance are charged on top.' },
      ],
    },
    {
      kind: 'chu',
      title: 'How the monthly counter reading works',
      paragraphs: [
        "On the reading day, open \"Counter\" on the display or print the Counter sheet, and find the \"Total\" line. Take last month's figure away from this month's to get the number of copies made. Take away the allowance as well and you have the copies over it. The article on [reading the copy counter](/xem-so-dem-may-photocopy) shows which buttons to press on each series of machine.",
        "If the machine is on a network, our software reads the counter every day and nobody has to go and photograph it. If it isn't, take a photo of the printed Counter sheet and send it to us on Zalo. The \"Total\" line must be easy to read. Add the name of the machine or the room, because the sheet shows only a serial number. If the photo is blurred, we'll ask you for another one rather than guess.",
        "The most common mistake is reading the \"Copy\" or \"Print\" line instead of \"Total\". The date printed on the Counter sheet is sometimes a day behind because the clock in the machine hasn't been set, but the figure is still right. The statement we send you lists this period's reading, the previous reading, the allowance and the copies over it, so you can check it by doing the subtraction yourself.",
      ],
      image: { src: '/anh/tu-dong-hoa-chot-so-dem-en.webp', alt: 'Photocopier counter screen beside a table that works out the number of copies made in the month', caption: "Read the \"Total\" line, then subtract. The table lists this month's reading, last month's, the copies made, the allowance and the copies over it. Redrawn and translated screen, the figures are examples." },
    },
    {
      kind: 'vung',
      title: 'Where we place rental machines',
      intro: 'A technician can only get to a faulty machine if it is close by, so we rent out photocopiers in these four wards only.',
      items: VUNG_AN_DUONG,
    },
  ],
  faqs: [
    { question: 'How is photocopier rental priced?', answer: "It depends on the type of machine and the monthly copy allowance. As long as you stay within the allowance, you just pay the rent. If you go over it, the extra copies are charged on top. Tell us on Zalo 0966.228.133 how much you print and we'll send you a specific proposal." },
    { question: 'Does the rental include toner and maintenance?', answer: 'That depends on the proposal. It says clearly from the start what we take care of and what you take care of. We install the machine only after you have read it and agreed.' },
    { question: 'Can the photocopier print and scan over the network?', answer: 'Yes, if the machine has a network port. At handover we set up printing on each computer and scanning to a shared folder.' },
    { question: 'What if we start printing more while we are renting?', answer: "Tell us. We'll look back at the counter readings for the last few months, then change the allowance or swap the machine for a heavier-duty one." },
    { question: 'Can our organisation have a contract and an invoice?', answer: "Yes. Give us your organisation's name and tell us which documents you need right at the start, so that we can prepare all the paperwork. If you would like to see beforehand what a rental contract usually contains, there is a [photocopier rental contract template](/mau-hop-dong-thue-may-photocopy) to download (in Vietnamese)." },
  ],
  band: { title: 'A photocopier for your office', text: "Send us the number of pages you print in a month and a photo of where the machine will stand, and we'll tell you which one fits." },
};
