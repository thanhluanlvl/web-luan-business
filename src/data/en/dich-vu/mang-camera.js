import { VUNG_AN_DUONG } from './chung.js';

/* Bản tiếng Anh của trang camera, mạng, Wi-Fi tại An Dương (src/data/dich-vu/mang-camera.js). Đổi nội dung bản tiếng Việt thì đổi cả ở đây. */
export default {
  slug: 'lap-camera-mang-wifi-an-duong',
  updated: '2026-12-28',
  crumb: 'CCTV, networks and Wi-Fi',
  linhVuc: 'sua-may-in',
  vung: 'an-duong',
  tenDichVu: 'CCTV, network and Wi-Fi installation and repair in An Duong, Hai Phong',
  tomTat: 'Cameras fitted and repaired, network cabling, Wi-Fi coverage from room to room, printers and photocopiers connected to the network.',
  metaTitle: 'CCTV, network and Wi-Fi installation in An Duong, Hai Phong',
  metaDescription: 'CCTV installed and repaired, network cabling and room-to-room Wi-Fi in An Duong, Hai Phong. We test the cables and show you the fault first. Zalo 0966.228.133.',
  title: 'CCTV, network and Wi-Fi installation in An\u00a0Duong, Hai\u00a0Phong',
  lead: 'We install and repair CCTV cameras, networks and Wi-Fi in the four wards of An Duong, An Hai, An Phong and Hong An. If the Wi-Fi is weak in the back rooms, a whole office drops offline, or a camera stutters or loses its picture, we test the cabling first. We show you where the bottleneck is, and only then tell you what should be replaced.',
  image: '/anh/camera-canh-cua-cuon.webp',
  imageAlt: 'White pan-and-tilt camera on a wall beside a roller shutter, with a white cable running into its base',
  imagePosition: '50% 32%',
  baiViet: ['scan-ricoh-ve-may-tinh', 'loi-may-in-chia-se-windows-11', 'may-in-khong-nhan-lenh-in'],
  soBai: 4,
  blocks: [
    {
      kind: 'viec',
      laDichVu: true,
      title: 'What we install and repair',
      intro: 'Repairs to printers, photocopiers and computers have their own pages, which you can open from the main page for [on-site repairs in An Duong](/dich-vu-sua-chua-thiet-bi-an-duong).',
      items: [
        { ten: 'CCTV camera installation and repair', moTa: 'We fit new cameras, replace the hard drive in the recorder and set up viewing on your phone. When a camera has lost its picture, we trace the fault from the power supply along the cable to the network switch.' },
        { ten: 'Network cabling and switches', moTa: "For homes, shops and offices. Desktop computers, printers and cameras should each have their own cable. Don't pile everything onto the Wi-Fi." },
        { ten: 'Wi-Fi coverage from room to room', moTa: 'We add access points in the right places, all under one network name, so you can walk from one room to the next without reconnecting.' },
        { ten: 'Connecting printers and photocopiers to the network', moTa: "The whole office prints to one machine, and scans go straight to each person's computer.", to: '/cai-may-photocopy-in-qua-mang' },
      ],
    },
    {
      kind: 'bang',
      title: 'Network and camera faults: what is probably wrong',
      table: {
        head: ["What's happening", 'Common cause', 'Try this first'],
        rows: [
          ['One computer is offline, but the others are fine', "That computer's own cable, plug or settings", 'Plug it into a cable that you know is working'],
          ['Everyone is offline and the modem shows a red light', "The internet provider's line", "Switch the modem off for one minute, then on again. If the light is still red, call your internet provider's hotline first"],
          ['The Wi-Fi is connected but slow, and it comes and goes', 'The router or access point is far away, the walls are thick, or too many devices are using it', 'Stand right next to the router or access point and try again. If it is much faster there, a weak signal is the cause'],
          ["The printer or scanner and the computer suddenly can't find each other", 'Someone has plugged in an extra router, and the two machines are now on two separate networks', 'Ask around the office whether anyone has just plugged in a new device'],
          ['Several cameras stutter at the same time', 'A weak backbone cable (the main cable that links the switches), or an old switch that runs at only 100 Mbps', 'Check whether the stuttering cameras are all on the same switch'],
          ['One camera has gone dead', 'The power supply to that camera, or water in an outdoor cable connection', "Wait for a technician. Don't climb up and open the electrical box yourself"],
        ],
      },
    },
    {
      kind: 'chu',
      title: 'Test the cabling first, then decide what to replace',
      paragraphs: [
        "A stuttering picture isn't always the camera's fault. When a lot of cameras feed into one old switch and the viewing computer pulls its pictures through the same cable, every camera stutters. We can lay a new backbone cable, fit a faster switch and give the viewing computer a line of its own. Sometimes that cures it without replacing a single camera.",
        "Wi-Fi is the same. If you buy another router and plug it in just anywhere, the signal stays weak. You also end up with two separate networks, so the printer and the computers can't find each other. Look at which rooms have thick walls and where most people use the Wi-Fi before you choose the spot.",
        "When the problem is on your internet provider's side, we tell you so. You can then call their hotline and save the cost of a technician.",
      ],
      image: { src: '/anh/bo-chia-poe-cap-nguon-camera.webp', alt: 'A hand holding a PoE network switch with four powered ports and two uplink ports', caption: 'A PoE switch: one network cable carries the picture and powers the camera as well.' },
    },
    {
      kind: 'viec',
      title: 'What to decide before you have CCTV installed',
      items: [
        { ten: 'How many days you need to look back', moTa: 'The size of the hard drive depends on how long you keep recordings and how many cameras you have.' },
        { ten: 'Clear faces or a general view', moTa: 'At an entrance or a till you need to see faces clearly, so the camera must be close and at the right angle. A large yard needs a wide view.' },
        { ten: 'Recording all the time or only when someone is there', moTa: 'It is best to record all the time and switch on motion detection as well, so that movement is marked. When you play it back, you can jump straight to the parts with people in them.' },
        { ten: 'Who is allowed to watch', moTa: "Give each person their own account, and delete it when they leave. Don't keep the maker's default password." },
        { ten: 'Whether a camera points at the neighbours', moTa: "Film only your own premises. Avoid changing rooms, toilets and the neighbours' doors." },
        { ten: 'What happens in a power cut', moTa: 'If you want the recorder to keep running when the power goes, both the recorder and the switch need a battery backup (UPS).' },
      ],
    },
    {
      kind: 'buoc',
      title: 'From your first photo to running the cable',
      steps: [
        { title: 'A photo of where the modem is', text: 'Include the modem, the switch, the recorder and all the cables plugged into them.' },
        { title: 'A hand-drawn plan', text: 'Show how many rooms and floors there are, where the Wi-Fi is weak and where you need cameras.' },
        { title: 'The technician comes and runs tests', text: 'They test the cabling, measure the signal in each room and show you where the bottleneck is.' },
        { title: 'We agree, then we start', text: "We tell you what equipment and how much cable you need, and what it costs. We don't run any cable until you agree." },
      ],
    },
    {
      kind: 'chu',
      title: 'Connect printers and photocopiers by cable',
      paragraphs: [
        "If a whole office shares one printer, plug a network cable straight into it and don't connect it by Wi-Fi. When the Wi-Fi drops out for a moment, the computers show \"Offline\" and everyone thinks the printer is broken.",
        'Once the cable is in, give the machine a fixed IP address. After a power cut the address stays the same, so the computers can still find it and scanning still works.',
        'If the network is working but the photocopier jams, leaves lines on copies or shows an error code, see [photocopier repair in An Duong](/sua-may-photocopy-an-duong).',
      ],
      image: { src: '/anh/cam-day-mang-vao-may-photocopy.webp', alt: 'White network cable plugged into the Ethernet port at the back of a photocopier, with the port light on', caption: 'The network port at the back of a photocopier. When the light is on, the cable is working.', position: '50% 30%' },
    },
    { kind: 'vung', title: 'Where our technicians come to you', items: VUNG_AN_DUONG },
  ],
  faqs: [
    { question: 'The internet is down. Should I contact you or my internet provider?', answer: "If the signal light on the modem is red or off, call your internet provider's hotline first. If the modem looks normal and some devices get online while others don't, the fault is in the cables or the Wi-Fi inside your building. In that case, message us." },
    { question: 'The Wi-Fi is weak in the back rooms. Will another router fix it?', answer: 'Not necessarily. In the wrong place it will still be weak. It is better to run a cable to an access point near that room and give it the same network name as the main router.' },
    { question: 'Why does the camera picture freeze on my phone?', answer: 'Usually the upload speed is too low, or you are watching the high-resolution stream. In the app, switch to the sub-stream, which has a smaller picture and uses less bandwidth, then look again. If it still freezes, the cabling has to be tested.' },
    { question: 'We changed the Wi-Fi password and the cameras lost their picture. Why?', answer: "Cameras connected by Wi-Fi still remember the old password, so each one has to be connected again. Wired cameras aren't affected." },
    { question: 'How much does it cost to install CCTV cameras?', answer: "It depends on the number of cameras, the length of cable and how many days of recordings you need to keep. Take photos of the places where you want cameras and send them to 0966.228.133 on Zalo, Vietnam's most used messaging app. We'll look at them and tell you the cost." },
    { question: 'Do you install outside An Duong?', answer: 'Not at the moment. We only install and repair in the four wards of An Duong, An Hai, An Phong and Hong An, so that we can come back for maintenance.' },
    { question: 'Can you provide an invoice for an office or a school?', answer: "Yes. Tell us your organisation's name and the documents you need right at the start, so that we can prepare all the paperwork." },
  ],
  band: { title: 'If your Wi-Fi is weak or a camera has no picture', text: 'Take photos of the modem, the switch and the recorder, and send them on Zalo 0966.228.133.' },
};
