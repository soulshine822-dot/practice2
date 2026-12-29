import type { Star } from "./stars";

export type News = {
  id: string;
  /** 發布（或事件）日期 YYYY-MM-DD */
  date: string;
  tag: string;
  title: string;
  summary: string;
  body: string[];
  /** 本站有介紹的相關女優 */
  related: Star["slug"][];
  sources: { title: string; outlet: string; date: string; url: string }[];
};

/** 新的放前面 */
export const NEWS: News[] = [
  {
    id: "hk-mega-fans-expo-cancelled",
    date: "2026-11-12",
    tag: "活動",
    title: "香港成人展「MEGA FANS EXPO 2026」開幕前取消　瀬戸環奈、河北彩花發文表達遺憾",
    summary:
      "原定 11 月 13～15 日在香港舉行、邀請多位日本女優出席的粉絲活動，在開幕前兩天宣布取消。多位女優在社群平台表示未能入境香港。",
    body: [
      "原定 2026 年 11 月 13 日至 15 日在香港富豪機場酒店舉行的「MEGA FANS EXPO 2026」，在開幕前兩天的 11 日由主辦方發出新聞稿，確認活動取消。這原本是香港首個大型的日本女優粉絲活動，規劃了粉絲見面會、舞台表演與限定周邊販售。",
      "據香港01報導，多名女優 11 日抵達香港後，相繼在社群平台表示未獲准入境並返回日本。擔任特別嘉賓兼司儀的波多野結衣表示「必須回日本了」，橘メアリー則發文致歉，說所有出演女優、經紀人與工作人員都未能入境。報導中沒有香港入境處的正式說明，未獲准入境的原因目前不明。",
      "根據 ORICON NEWS 的報導，原定出席的女優有 28 人（香港01 則寫約 30 人）。瀬戸環奈和河北彩花都在名單中，兩人 12 日分別在 X 發文，瀬戸環奈說「言葉になりません…」（無法用言語形容），河北彩花說「今は本当に悔しい」（現在真的很不甘心）。",
      "主辦方表示詳情稍後再說明，購票者的退款等後續安排請以主辦方公告為準。",
    ],
    related: [],
    sources: [
      {
        title: "成人展取消｜參展日本女優包括波多野結衣、河北彩花等　名單一覽",
        outlet: "香港01",
        date: "2026-11-11",
        url: "https://www.hk01.com/%E7%A4%BE%E6%9C%83%E6%96%B0%E8%81%9E/60409753/%E6%88%90%E4%BA%BA%E5%B1%95%E5%8F%96%E6%B6%88-%E5%8F%83%E5%B1%95%E6%97%A5%E6%9C%AC%E5%A5%B3%E5%84%AA%E5%8C%85%E6%8B%AC%E6%B3%A2%E5%A4%9A%E9%87%8E%E7%B5%90%E8%A1%A3-%E6%B2%B3%E5%8C%97%E5%BD%A9%E8%8A%B1%E7%AD%89-%E5%90%8D%E5%96%AE%E4%B8%80%E8%A6%BD",
      },
      {
        title: "瀬戸環奈＆河北彩花、“香港イベント中止”受け心境「言葉になりません…」「今は本当に悔しい」",
        outlet: "ORICON NEWS（livedoor 轉載）",
        date: "2026-11-12",
        url: "https://news.livedoor.com/topics/detail/32800339/",
      },
    ],
  },
  {
    id: "minamo-retire-2026",
    date: "2026-06-14",
    tag: "引退倒數",
    title: "MINAMO 將於 2026 年底引退　出道約 5 年，之後轉往藝人與模特兒發展",
    summary:
      "2021 年出道的 MINAMO 已在今年 6 月宣布，將在 2026 年 12 月 31 日結束 AV 女優的工作，距離引退只剩最後一個月。",
    body: [
      "MINAMO 在 2026 年 6 月 14 日於 SOD（Soft On Demand）東京總公司舉行的粉絲活動暨記者會上宣布，將在同年 12 月 31 日從 AV 女優的工作引退。",
      "她在 2021 年 5 月出道，到年底正好約 5 年。根據日文維基百科的記載，引退後她預計繼續以藝人與模特兒的身分活動。",
      "進入 12 月，距離她引退只剩最後一個月。之後的活動預定以本人及所屬事務所的正式公告為準。",
    ],
    related: [],
    sources: [
      {
        title: "MINAMO (モデル)（引用日刊スポーツ等報導）",
        outlet: "日文維基百科",
        date: "2026-12-04 查閱",
        url: "https://ja.wikipedia.org/wiki/MINAMO_(%E3%83%A2%E3%83%87%E3%83%AB)",
      },
    ],
  },
];
