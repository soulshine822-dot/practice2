# 人氣女優名鑑

以公開資料整理近一年（2025/12–2026/12）受到關注的 10 位日本女優，是一個 Next.js 練習專案。

> **18+**：本站介紹成人影片產業的相關人物，僅適合成年人瀏覽。內容只有文字介紹與公開活動照片，不含成人影像或購買連結。

## 功能

- **女優一覽**：首頁以卡片呈現 10 位女優，排列不分先後
- **個人頁面**：基本資料、經歷簡介與更多照片
- **新聞動向**：整理近期相關新聞，每則附上原始來源
- **戀愛運勢抽籤**：隨機抽出今日的感情運勢
- **年齡確認**：首次進站時確認是否年滿 18 歲

## 使用技術

Next.js 16（App Router）、React 19、TypeScript、Tailwind CSS 4

## 資料與照片來源

- 基本資料與經歷整理自日文維基百科（2026 年 12 月查閱）
- 人物照片來自 Wikimedia Commons，採創用 CC 授權；作者與授權標示於網站上的照片下方，完整紀錄在 `src/data/photos.json` 和 `src/data/gallery.json`

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
