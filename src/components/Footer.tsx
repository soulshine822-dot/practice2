export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-semibold tracking-tight">人氣女優名鑑</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Next.js 練習專案。以公開資料整理近一年人氣日本女優，不提供任何成人影像或購買連結。
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">照片來源</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            所有照片皆來自 Wikimedia Commons，為公開活動中拍攝、採創用 CC 授權的照片；作者與授權標示於每張照片下方。
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">資料說明</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            基本資料與經歷整理自日文維基百科（2026 年 12 月查閱）。
          </p>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        Practice Project · Built with Next.js &amp; Tailwind CSS · 未滿 18 歲請勿瀏覽
      </div>
    </footer>
  );
}
