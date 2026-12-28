import { VUNG_AN_DUONG } from './chung.js';

/* Bản tiếng Anh của trang sửa máy tính, laptop tại An Dương (src/data/dich-vu/sua-may-tinh.js). Đổi nội dung bản tiếng Việt thì đổi cả ở đây. */
export default {
  slug: 'sua-may-tinh-an-duong',
  updated: '2026-12-28',
  crumb: 'Computer and laptop repair',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'Computer and laptop repair in An Duong, Hai Phong',
  tomTat: 'Slow computers, no power, blue screens, installing Windows, fitting an SSD. We copy your data before we start the repair.',
  metaTitle: 'Computer and laptop repair in An Duong, Hai Phong',
  metaDescription: 'Computer and laptop repair in An Duong, Hai Phong: slow PC, no power, blue screen, Windows reinstall, new SSD. We copy your data first. Zalo 0966.228.133.',
  title: 'Computer and laptop repair in An\u00a0Duong, Hai\u00a0Phong',
  lead: "We repair computers and laptops in the four wards of An Duong, An Hai, An Phong and Hong An. That covers slow machines, no power, blue screens, Windows reinstalls and new SSDs. Send a photo of the screen on Zalo, Vietnam's most used messaging app. A technician will tell you whether it can be done remotely or needs a visit.",
  image: '/anh/man-hinh-xanh-may-tinh.webp',
  imageAlt: 'Desktop computer showing a blue screen that says the device ran into a problem and needs to restart',
  imagePosition: '45% 40%',
  baiViet: ['cai-lai-win-co-mat-du-lieu-khong', 'may-in-khong-nhan-lenh-in', 'loi-may-in-chia-se-windows-11'],
  soBai: 5,
  blocks: [
    {
      kind: 'viec',
      title: "What's wrong with your computer",
      items: [
        { ten: 'Slow, and everything takes a long time to open', moTa: 'Press Ctrl + Shift + Esc and see whether "Disk" stays close to 100%. If the computer still has an HDD (the older type of drive, with a spinning disk), changing to an SSD makes the most noticeable difference. An SSD has no spinning disk and reads much faster.' },
        { ten: 'Nothing happens when you press the power button', moTa: 'Unplug it, try another socket, remove all USB devices and press the button again. If it is still dead, stop pressing and let a technician test the power supply.' },
        { ten: "Says it can't find a boot device", moTa: 'The line "Reboot and Select proper Boot device" means the computer can\'t find Windows. Sometimes it is only because a USB stick was left in, and sometimes the hard drive is about to fail.' },
        { ten: 'Blue screen, restarts by itself', moTa: 'Take a photo of the error code on the screen. If you have just plugged in a new device or updated Windows, tell us that too.' },
        { ten: 'Trouble with Word, Zalo, a printer or a digital signature', moTa: 'Most of these can be fixed remotely. You sit at your desk and watch the technician work on your screen.' },
        { ten: 'Strange adverts, files that rename themselves', moTa: "These are signs of malware. Unplug the network cable, and on a laptop turn off the Wi-Fi as well. Don't move a USB stick from this computer to another one. Then call a technician." },
      ],
    },
    {
      kind: 'bang',
      title: 'What we can do remotely and what needs a visit',
      table: {
        head: ['Job', 'How', 'Why'],
        rows: [
          ['Setting up a printer, clearing a stuck print job, software faults', 'Remotely', 'This can be done as long as the computer still starts and is online'],
          ['Reinstalling Windows', 'On site. Some computers can be done remotely', 'It depends on the model and the connection. We look at the computer before we answer'],
          ['Fitting an SSD, RAM or a power supply, cleaning the fan', 'A technician comes, or you bring it in', 'The computer has to be opened'],
          ['No power, no picture on the screen', 'You bring it in, or a technician comes', 'It has to be tested, and parts have to be swapped to find the fault'],
          ['The whole office is offline, or the Wi-Fi comes and goes', 'A technician comes', 'The cables and the network switch have to be checked. See [CCTV, networks and Wi-Fi](/lap-camera-mang-wifi-an-duong)'],
        ],
      },
    },
    {
      kind: 'buoc',
      title: 'Your data first, then the repair',
      steps: [
        { title: 'We ask what you need to keep', text: 'Desktop, Documents, Downloads, files in Zalo on the computer, passwords saved in the browser, accounting software, digital signatures.' },
        { title: 'We copy it out and check twice', text: 'We compare the number of files and the total size in both places, and open a few files to test them. Only when everything matches do we touch the old drive.' },
        { title: 'We set up the computer and put the data back', text: 'We install Windows, the printer, Vietnamese typing software and the programs you use. Then we copy your data back to where it was.' },
        { title: "We don't wipe the old drive yet", text: 'If the drive was replaced, keep the old one untouched. Use the new one for a while, and decide about the old one when you are sure nothing is missing.' },
      ],
    },
    {
      kind: 'chu',
      title: 'If the hard drive is clicking, switch off at once',
      paragraphs: [
        "Switch the computer off if the drive shows up one moment and not the next, if copying stops halfway, or if you hear clicking. Don't try to carry on copying. The longer a failing drive runs, the harder it is to get the data back. We don't recover data from drives with mechanical damage inside. If that is what we find, we say so plainly, so that you aren't left waiting.",
        'Keep at least two copies of important files, in two different places. For example, have one on the computer and one on an external drive or in Google Drive.',
      ],
      image: { src: '/anh/mo-nap-day-laptop-xem-o-cung.webp', alt: 'Laptop with its bottom cover off, showing the SSD, the circuit board and the cooling fan', caption: 'A laptop with the bottom cover off. The SSD sits in a corner of its own and can be taken out to copy the data.', position: '50% 20%' },
    },
    {
      kind: 'chu',
      title: "Error 0xc000000f: don't rush to reinstall Windows",
      paragraphs: [
        'The line "A required device isn\'t connected or can\'t be accessed" means one of two things. Either the computer can\'t read the drive that holds Windows, or the boot files on that drive are damaged. Your data isn\'t necessarily lost.',
        "Remove all USB sticks, memory cards and external drives, then switch on again once. If the message comes back, switch off. Don't follow a reinstall guide from the internet before the data has been copied out.",
        'The technician checks whether the computer still detects the drive. If it does, sometimes only the boot files need repairing. If it doesn\'t, the next things to check are the cable and the drive itself.',
      ],
      image: { src: '/anh/may-tinh-bao-loi-0xc000000f.webp', alt: 'Blue "Recovery" screen with the words "Your PC/Device needs to be repaired" and error code 0xc000000f', caption: 'Get the error code in the photo as well, like this, then send it to the technician.', position: '50% 0%' },
    },
    {
      kind: 'bang',
      title: 'Upgrade the computer or replace it',
      table: {
        head: ['What you notice', 'What to do'],
        rows: [
          ['Still has an HDD and takes a very long time to start', 'Fit an SSD and do a clean install of Windows'],
          ['Freezes with many browser tabs or Excel files open', 'Look at "Memory" in Task Manager. If it is nearly full, add RAM'],
          ['Gets hot after a while, and the fan is loud', 'Clean the fan and replace the thermal paste'],
          ["Can't be upgraded to Windows 11", 'Microsoft ended support for Windows 10 on 14 October 2025. If you use the computer for accounting or banking, think about replacing it'],
          ['Older laptop with a failed motherboard or screen', 'Ask the price of the part first. Replacing the laptop often makes more sense'],
        ],
      },
    },
    { kind: 'vung', title: 'Where our technicians come to you', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'Can you repair a computer at my home?', answer: "Yes, in the four wards of An Duong, An Hai, An Phong and Hong An. Many software faults can be fixed remotely, so you don't have to wait for a technician to come." },
    { question: 'Will I lose my data if Windows is reinstalled?', answer: 'A clean install wipes drive C, and Desktop, Documents and Downloads are all on drive C. That is why everything has to be copied out before the install. Drive D can usually be left as it is.' },
    { question: 'Does a new SSD mean reinstalling everything?', answer: 'Not necessarily. Windows can be copied to the new drive exactly as it is. If the computer already has a lot of small faults, it is better to do a clean install of Windows and then put your data back.' },
    { question: "What should I do if my computer won't start after a power cut?", answer: "Unplug the power cable, hold the power button down for about ten seconds, plug the cable back in and try again. If it still won't start, bring the computer to our shop so that we can test the power supply." },
    { question: 'Is an old computer worth repairing?', answer: "Yes, if it is only slow because of an HDD or too little RAM. If the motherboard has failed, or several things have failed at once, we'll tell you honestly that it is better to replace it." },
    { question: 'How much does a computer repair cost?', answer: 'It depends on the fault and the parts. Once we have looked at the computer we tell you the cost, and we start only when you agree.' },
    { question: 'Can our office get an invoice for the repair?', answer: "Yes. Right from the start, tell us your organisation's name, its tax code (mã số thuế) and which documents you need." },
  ],
  band: { title: "If your computer is slow or won't start", text: 'Take a photo of the screen with the error and send it on Zalo 0966.228.133, or call us.' },
};
