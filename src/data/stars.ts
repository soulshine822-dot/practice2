import photos from "./photos.json";
import gallery from "./gallery.json";

export type Photo = {
  src: string;
  author: string;
  license: string;
  /** 拍攝日期 YYYY/MM/DD */
  date: string;
  source: string;
};

export type Star = {
  slug: keyof typeof photos;
  name: string;
  kana: string;
  /** 出生年（維基百科未記載者省略） */
  born?: string;
  /** 身長 cm（日文維基百科） */
  height: number;
  /** 三圍 B-W-H cm（日文維基百科） */
  sizes: [number, number, number];
  /** 罩杯（日文維基百科） */
  cup: string;
  intro: string;
  wiki: string;
  /** 裁切成 4:5 的人像照（首頁與內頁主照片） */
  photos: Photo[];
  /** 未裁切的原圖（內頁「更多照片」） */
  gallery: (Photo & { w: number; h: number; cropped?: boolean })[];
};

const wiki = (name: string) => `https://ja.wikipedia.org/wiki/${encodeURIComponent(name)}`;

const base: Omit<Star, "photos" | "gallery">[] = [
  {
    slug: "aizawa-miyu",
    height: 155,
    sizes: [90, 56, 94],
    cup: "F",
    name: "逢沢みゆ",
    kana: "あいざわ みゆ",
    born: "2001",
    intro:
      "12 歲起以偶像團體成員身分活動，退團後取得保育士資格並工作兩年，之後轉入 AV。2025 年起以企劃單體女優身分活躍，是近年最具人氣的女優之一。",
    wiki: wiki("逢沢みゆ"),
  },
  {
    slug: "matsumoto-ichika",
    height: 153,
    sizes: [68, 58, 86],
    cup: "B",
    name: "松本いちか",
    kana: "まつもと いちか",
    born: "2000",
    intro:
      "2019 年 9 月出道，2021 年獲得週刊 Playboy「エロデミー賞」主演女優賞。2025 年 5 月與倉本すみれ組成偶像團體「fleuЯR」，也以歌手身分活動。",
    wiki: wiki("松本いちか"),
  },
  {
    slug: "satsuki-ena",
    height: 152,
    sizes: [85, 67, 95],
    cup: "E",
    name: "沙月恵奈",
    kana: "さつき えな",
    born: "1999",
    intro:
      "2020 年 9 月出道，隔年轉為企劃單體女優。2026 年 1 月起成為 KMP 新廠牌「sugar」的專屬女優，同年 3 月在台灣的大人國成人展獲得 BEST HEALING SMILE AWARD。",
    wiki: wiki("沙月恵奈"),
  },
  {
    slug: "nanasawa-mia",
    height: 145,
    sizes: [79, 54, 80],
    cup: "C",
    name: "七沢みあ",
    kana: "ななさわ みあ",
    born: "1998",
    intro:
      "2017 年 11 月以 MOODYZ 專屬女優出道，至今仍持續活躍。也是近代麻將水著祭等活動的常客。",
    wiki: wiki("七沢みあ"),
  },
  {
    slug: "okuda-saki",
    height: 148,
    sizes: [92, 55, 80],
    cup: "H",
    name: "奥田咲",
    kana: "おくだ さき",
    born: "1992",
    intro:
      "2011 年出道，2013 年起擔任 S1 專屬女優，是史上第三位達成 S1 專屬滿 10 年的女優，也長期參與舞台劇演出。作品總數在 2025 年 1 月達到 200 部。",
    wiki: wiki("奥田咲"),
  },
  {
    slug: "yura-kana",
    height: 143,
    sizes: [85, 58, 88],
    cup: "B",
    name: "由良かな",
    kana: "ゆら かな",
    born: "2003",
    intro:
      "2022 年 4 月出道，之後轉為企劃單體女優，以寬廣的戲路受到好評。2026 年 3 月在台灣的大人國成人展獲獎。",
    wiki: wiki("由良かな"),
  },
  {
    slug: "yumeno-aika",
    height: 149,
    sizes: [79, 52, 78],
    cup: "H",
    name: "夢乃あいか",
    kana: "ゆめの あいか",
    born: "1994",
    intro:
      "2013 年 5 月以 S1 專屬女優出道，專屬資歷超過 10 年，是該廠牌年資最深的女優之一，至今仍持續推出新作。",
    wiki: wiki("夢乃あいか"),
  },
  {
    slug: "ono-rikka",
    height: 148,
    sizes: [81, 58, 82],
    cup: "F",
    name: "小野六花",
    kana: "おの りっか",
    born: "2002",
    intro:
      "2020 年 5 月出道，出道作便引起廣大討論，現為 MOODYZ 專屬女優。2022 年以歌手身分出道，2024 年起也是偶像團體「ねこまんまっ!! from お月ちゃんのうた」的成員。",
    wiki: wiki("小野六花"),
  },
  {
    slug: "aimi-rika",
    height: 145,
    sizes: [79, 53, 78],
    cup: "H",
    name: "逢見リカ",
    kana: "あいみ りか",
    born: "1999",
    intro:
      "2019 年 4 月以 S1 專屬女優出道，之後也以遊戲實況、淺草 ROCK 座舞台等活動拓展領域。2026 年 3 月在台灣的大人國成人展獲得 BEST BREAKAWAY AWARD，同年 7 月起成為 DAHLIA 專屬女優。",
    wiki: wiki("逢見リカ"),
  },
  {
    slug: "tadai-mahiro",
    height: 156,
    sizes: [90, 58, 97],
    cup: "F",
    name: "唯井まひろ",
    kana: "ただい まひろ",
    born: "2000",
    intro:
      "2018 年以 SODstar 專屬女優出道，隔年拿下 SKY PerfecTV! 成人放送大賞新人女優賞與 SOD AWARD 最優秀新人賞。除了拍片也經營 YouTube 頻道，並活躍於綜藝節目與舞台活動。",
    wiki: wiki("唯井まひろ"),
  },
];

export const stars: Star[] = base.map((s) => ({ ...s, photos: photos[s.slug], gallery: gallery[s.slug] }));

export function getStar(slug: string) {
  return stars.find((s) => s.slug === slug);
}

export const LICENSE_URL: Record<string, string> = {
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export const SOURCES = [
  {
    title: "各女優的日文維基百科條目",
    outlet: "Wikipedia",
    date: "2026-12-29 查閱",
    url: "https://ja.wikipedia.org/",
  },
];
