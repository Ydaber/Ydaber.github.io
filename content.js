/*
  J·C·R 内容库
  每个项目可使用 image（单图）、video（影片）或 gallery（图集）。
  新增项目时，复制下方对象并替换文字与媒体路径即可。
  projectCategory 填 "3c" 或 "other"，控制首页分类；未填写时归入 OTHER。
*/
const projects = [
  {
    id: "01",
    title: "MelGeek / Valentine's Campaign",
    projectCategory: "3c",
    category: "Product photography / 2025",
    type: "object",
    year: "2025",
    client: "MelGeek",
    material: "Keyboard / Set design",
    mediaType: "gallery",
    cover: "./assets/projects/melgeek2025情人节海报/eva-02-01.jpg",
    media: "./assets/projects/melgeek2025情人节海报/eva-02-01.jpg",
    gallery: [
      "./assets/projects/melgeek2025情人节海报/eva-02-01.jpg",
      "./assets/projects/melgeek2025情人节海报/eva-02-02.jpg",
      "./assets/projects/melgeek2025情人节海报/eva-02-03.jpg",
      "./assets/projects/melgeek2025情人节海报/eva-02-04.jpg"
    ],
    alt: "EVA-02 keyboard product photography",
    description: "A red-toned product photography series pairing the EVA-02 keyboard with apples, tools and high-contrast light."
  },
  {
    id: "02",
    title: "Aulumu / Samsung Case",
    projectCategory: "3c",
    category: "Product photography",
    type: "object",
    year: "2026",
    client: "Aulumu",
    material: "Phone case / Photography",
    mediaType: "gallery",
    cover: "./assets/projects/奥鲁姆 三星手机壳2026/DSC09282.jpg",
    media: "./assets/projects/奥鲁姆 三星手机壳2026/DSC09282.jpg",
    gallery: [
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09282.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09316.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09466.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09494.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09527.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09541.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09612.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09652.jpg",
      "./assets/projects/奥鲁姆 三星手机壳2026/DSC09669.jpg"
    ],
    alt: "Aulumu Samsung phone case product photography",
    description: "A product photography series exploring the form, texture and everyday presence of an Aulumu Samsung phone case."
  },
  {
    id: "03",
    title: "MelGeek O2 / Work",
    projectCategory: "3c",
    category: "Product campaign / 2026",
    type: "object",
    year: "2026",
    client: "MelGeek",
    material: "Keyboard / Photography",
    mediaType: "gallery",
    cover: "./assets/projects/melgeek O2 2026办公键盘/画板 1.jpg",
    media: "./assets/projects/melgeek O2 2026办公键盘/画板 1.jpg",
    gallery: [
      "./assets/projects/melgeek O2 2026办公键盘/画板 1.jpg",
      "./assets/projects/melgeek O2 2026办公键盘/社媒模版_画板 2 副本.jpg",
      "./assets/projects/melgeek O2 2026办公键盘/社媒模版_画板 2 副本 2.jpg",
      "./assets/projects/melgeek O2 2026办公键盘/社媒模版_画板 2 副本 3.jpg",
      "./assets/projects/melgeek O2 2026办公键盘/社媒模版_画板 2 副本 4.jpg",
      "./assets/projects/melgeek O2 2026办公键盘/社媒模版_画板 2 副本 5.jpg"
    ],
    alt: "MelGeek O2 keyboard campaign",
    description: "A visual campaign for the MelGeek O2 keyboard, created for work and everyday use."
  },
  {
    id: "04",
    title: "MelGeek / In Store",
    projectCategory: "3c",
    category: "Commercial photography",
    type: "object",
    year: "2026",
    client: "MelGeek",
    material: "Retail / Advertising",
    mediaType: "gallery",
    cover: "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0356.jpg",
    media: "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0356.jpg",
    gallery: [
      "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0356.jpg",
      "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0403.jpg",
      "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0647.jpg",
      "./assets/projects/melgeek门店线下广告2026/线下门店商业广告0937.jpg"
    ],
    alt: "MelGeek retail advertising photography",
    description: "A series of commercial images created for MelGeek's in-store advertising."
  },
  {
    id: "05", title: "TTC / Snowflake Switch", projectCategory: "3c", category: "Product photography", type: "object", year: "2025", client: "TTC", material: "Keyboard switch / Photography", mediaType: "gallery",
    cover: "./assets/projects/TTC 雪花轴体 2025/_D5A9729.jpg", media: "./assets/projects/TTC 雪花轴体 2025/_D5A9729.jpg",
    gallery: ["./assets/projects/TTC 雪花轴体 2025/_D5A9729.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9731.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9741.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9744.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9747.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9749.jpg", "./assets/projects/TTC 雪花轴体 2025/_D5A9876.jpg"],
    alt: "TTC Snowflake keyboard switch photography", description: "Product imagery for TTC's Snowflake keyboard switches."
  },
  {
    id: "06", title: "MelGeek / Made68P+", projectCategory: "3c", category: "Product photography", type: "object", year: "2025", client: "MelGeek", material: "Keyboard / Photography", mediaType: "gallery",
    cover: "./assets/projects/melgeek Made68P+ 2025/Made684776.jpg", media: "./assets/projects/melgeek Made68P+ 2025/Made684776.jpg",
    gallery: ["./assets/projects/melgeek Made68P+ 2025/Made684776.jpg", "./assets/projects/melgeek Made68P+ 2025/Made684788.jpg", "./assets/projects/melgeek Made68P+ 2025/Made684800.jpg", "./assets/projects/melgeek Made68P+ 2025/Made684822.jpg", "./assets/projects/melgeek Made68P+ 2025/Made684837.jpg"],
    alt: "MelGeek Made68P+ keyboard photography", description: "A product photography series for the MelGeek Made68P+ keyboard."
  },
  {
    id: "07", title: "MelGeek / Made68U+", projectCategory: "3c", category: "Product campaign", type: "object", year: "2025", client: "MelGeek", material: "Keyboard / Visual content", mediaType: "gallery",
    cover: "./assets/projects/melgeek Made68U+ 2025/画板 1.jpg", media: "./assets/projects/melgeek Made68U+ 2025/画板 1.jpg",
    gallery: ["./assets/projects/melgeek Made68U+ 2025/画板 1.jpg", "./assets/projects/melgeek Made68U+ 2025/画板 2.jpg", "./assets/projects/melgeek Made68U+ 2025/画板 3.jpg", "./assets/projects/melgeek Made68U+ 2025/画板 4.jpg", "./assets/projects/melgeek Made68U+ 2025/画板 5.jpg", "./assets/projects/melgeek Made68U+ 2025/画板 6.jpg"],
    alt: "MelGeek Made68U+ keyboard campaign", description: "A visual campaign for the MelGeek Made68U+ keyboard."
  },
  {
    id: "08", title: "MelGeek / EVA Unit-01", projectCategory: "3c", category: "Product photography", type: "object", year: "2025", client: "MelGeek", material: "Keyboard / Photography", mediaType: "gallery",
    cover: "./assets/projects/melgeek Made68初号机联名 2025/EVA联名4877.jpg", media: "./assets/projects/melgeek Made68初号机联名 2025/EVA联名4877.jpg",
    gallery: ["./assets/projects/melgeek Made68初号机联名 2025/EVA联名4877.jpg", "./assets/projects/melgeek Made68初号机联名 2025/EVA联名4894.jpg", "./assets/projects/melgeek Made68初号机联名 2025/EVA联名4900.jpg", "./assets/projects/melgeek Made68初号机联名 2025/EVA联名4916.jpg", "./assets/projects/melgeek Made68初号机联名 2025/_D5A0075.jpg", "./assets/projects/melgeek Made68初号机联名 2025/_D5A0101.jpg", "./assets/projects/melgeek Made68初号机联名 2025/_D5A9887.jpg"],
    alt: "MelGeek Made68 EVA Unit-01 collaboration photography", description: "Product imagery for the MelGeek Made68 EVA Unit-01 collaboration."
  },
  {
    id: "09", title: "MelGeek / Studio Portraits I", projectCategory: "3c", category: "Product photography", type: "object", year: "2025", client: "MelGeek", material: "Campaign / Photography", mediaType: "gallery",
    cover: "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6322.jpg", media: "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6322.jpg",
    gallery: ["./assets/projects/melgeek外模拍摄女生2025/外模拍摄6322.jpg", "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6522.jpg", "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6575.jpg", "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6692.jpg", "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6774.jpg", "./assets/projects/melgeek外模拍摄女生2025/外模拍摄6860.jpg"],
    alt: "MelGeek campaign photography series one", description: "A studio photography series created for MelGeek."
  },
  {
    id: "10", title: "MelGeek / Studio Portraits II", projectCategory: "3c", category: "Product photography", type: "object", year: "2025", client: "MelGeek", material: "Campaign / Photography", mediaType: "gallery",
    cover: "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5487.jpg", media: "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5487.jpg",
    gallery: ["./assets/projects/melgeek外模拍摄男生2025/外模拍摄5487.jpg", "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5692.jpg", "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5885.jpg", "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5917.jpg", "./assets/projects/melgeek外模拍摄男生2025/外模拍摄5983.jpg", "./assets/projects/melgeek外模拍摄男生2025/外模拍摄6252.jpg"],
    alt: "MelGeek campaign photography series two", description: "A studio photography series created for MelGeek."
  },
  {
    "id": "11",
    "title": "MelGeek / Made68 Pink",
    "projectCategory": "3c",
    "category": "Product photography",
    "type": "object",
    "year": "—",
    "client": "MelGeek",
    "material": "Product / Photography",
    "mediaType": "gallery",
    "cover": "./assets/web-images/01/01.jpg",
    "media": "./assets/web-images/01/01.jpg",
    "gallery": [
      "./assets/web-images/01/01.jpg",
      "./assets/web-images/01/02.jpg",
      "./assets/web-images/01/03.jpg",
      "./assets/web-images/01/04.jpg",
      "./assets/web-images/01/05.jpg"
    ],
    "alt": "MelGeek / Made68 Pink product photography",
    "description": "A product photography series by J·C·R."
  },
  {
    "id": "12",
    "title": "MelGeek / Made68 Black",
    "projectCategory": "3c",
    "category": "Product photography",
    "type": "object",
    "year": "—",
    "client": "MelGeek",
    "material": "Product / Photography",
    "mediaType": "gallery",
    "cover": "./assets/web-images/02/01.jpg",
    "media": "./assets/web-images/02/01.jpg",
    "gallery": [
      "./assets/web-images/02/01.jpg",
      "./assets/web-images/02/02.jpg",
      "./assets/web-images/02/03.jpg",
      "./assets/web-images/02/04.jpg",
      "./assets/web-images/02/05.jpg"
    ],
    "alt": "MelGeek / Made68 Black product photography",
    "description": "A product photography series by J·C·R."
  },
  {
    "id": "13",
    "title": "MelGeek / Made84 Green",
    "projectCategory": "3c",
    "category": "Product photography",
    "type": "object",
    "year": "—",
    "client": "MelGeek",
    "material": "Product / Photography",
    "mediaType": "gallery",
    "cover": "./assets/web-images/03/01.jpg",
    "media": "./assets/web-images/03/01.jpg",
    "gallery": [
      "./assets/web-images/03/01.jpg",
      "./assets/web-images/03/02.jpg",
      "./assets/web-images/03/03.jpg",
      "./assets/web-images/03/04.jpg",
      "./assets/web-images/03/05.jpg",
      "./assets/web-images/03/06.jpg"
    ],
    "alt": "MelGeek / Made84 Green product photography",
    "description": "A product photography series by J·C·R."
  },
  {
    "id": "14",
    "title": "OyreIN / Mouse",
    "projectCategory": "3c",
    "category": "Product photography",
    "type": "object",
    "year": "2026",
    "client": "OyreIN",
    "material": "Product / Photography",
    "mediaType": "gallery",
    "cover": "./assets/web-images/04/01.jpg",
    "media": "./assets/web-images/04/01.jpg",
    "gallery": [
      "./assets/web-images/04/01.jpg",
      "./assets/web-images/04/02.jpg",
      "./assets/web-images/04/03.jpg",
      "./assets/web-images/04/04.jpg",
      "./assets/web-images/04/05.jpg",
      "./assets/web-images/04/06.jpg",
      "./assets/web-images/04/07.jpg",
      "./assets/web-images/04/08.jpg",
      "./assets/web-images/04/09.jpg",
      "./assets/web-images/04/10.jpg",
      "./assets/web-images/04/11.jpg"
    ],
    "alt": "OyreIN / Mouse product photography",
    "description": "A product photography series by J·C·R."
  },
  {
    "id": "15",
    "title": "MelGeek / REAL81 Waterproof Test",
    "vimeoId": "1256652842",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2026",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/01-selected.jpg",
    "media": "./assets/video-web/01.mp4",
    "alt": "MelGeek / REAL81 Waterproof Test product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "16",
    "title": "MelGeek / Made68 V2 TVC",
    "vimeoId": "1256653750",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2026",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/02-selected.jpg",
    "media": "./assets/video-web/02.mp4",
    "alt": "MelGeek / Made68 V2 TVC product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "17",
    "title": "MelGeek / Made68 V2",
    "vimeoId": "1256653753",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2026",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/03-selected.jpg",
    "media": "./assets/video-web/03.mp4",
    "alt": "MelGeek / Made68 V2 product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "18",
    "title": "MelGeek / VIVA63 TVC",
    "vimeoId": "1256653752",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2026",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/04-selected.jpg",
    "media": "./assets/video-web/04.mp4",
    "alt": "MelGeek / VIVA63 TVC product film",
    "description": "A product film by J·C·R.",
    "videos": [
      {
        "src": "./assets/video-web/05.mp4",
        "vimeoId": "1256653751",
        "poster": "./assets/video-covers/05-selected.jpg"
      },
      {
        "src": "./assets/video-web/06.mp4",
        "vimeoId": "1256653868",
        "poster": "./assets/video-covers/06-selected.jpg"
      }
    ]
  },
  {
    "id": "19",
    "title": "MelGeek / VIVA63",
    "vimeoId": "1256653869",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2026",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/07-selected.jpg",
    "media": "./assets/video-web/07.mp4",
    "alt": "MelGeek / VIVA63 product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "20",
    "title": "MelGeek / Singularity",
    "vimeoId": "1256653867",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2025",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/08-selected.jpg",
    "media": "./assets/video-web/08.mp4",
    "alt": "MelGeek / Singularity product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "21",
    "title": "MelGeek / Singularity Craft",
    "vimeoId": "1256653876",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2025",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/09-selected.jpg",
    "media": "./assets/video-web/09.mp4",
    "alt": "MelGeek / Singularity Craft product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "22",
    "title": "MelGeek / Singularity Features",
    "vimeoId": "1256653953",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2025",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/10-selected.jpg",
    "media": "./assets/video-web/10.mp4",
    "alt": "MelGeek / Singularity Features product film",
    "description": "A product film by J·C·R."
  },
  {
    "id": "23",
    "title": "MelGeek / Singularity Concept",
    "vimeoId": "1256653962",
    "projectCategory": "3c",
    "category": "Product film",
    "type": "object",
    "year": "2025",
    "client": "MelGeek",
    "material": "Product / Film",
    "mediaType": "video",
    "cover": "./assets/video-covers/11-selected.jpg",
    "media": "./assets/video-web/11.mp4",
    "alt": "MelGeek / Singularity Concept product film",
    "description": "A product film by J·C·R."
  }
];
