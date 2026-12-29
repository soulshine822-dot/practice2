import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/Parallax";
import StarCard from "@/components/StarCard";
import { SOURCES, stars } from "@/data/stars";

export default function Home() {
  const photoCount = stars.reduce((n, s) => n + s.gallery.length, 0);

  return (
    <main className="flex-1 overflow-x-clip">
      {/* ── Hero：Bento 格狀版面 ── */}
      <section className="relative">
        {/* 背景柔和色塊（僅裝飾，緩慢視差） */}
        <Parallax speed={0.3} className="pointer-events-none absolute -right-32 -top-20">
          <div className="h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-3xl" />
        </Parallax>
        <Parallax speed={0.15} className="pointer-events-none absolute -left-40 top-64">
          <div className="h-[24rem] w-[24rem] rounded-full bg-amber-300/30 blur-3xl" />
        </Parallax>

        <div className="relative mx-auto grid max-w-6xl gap-4 px-6 pb-16 pt-12 md:grid-cols-3">
          {/* 主標題 */}
          <div className="animate-fade-up rounded-3xl bg-white p-8 shadow-sm ring-1 ring-line md:col-span-2 md:row-span-2 md:p-12">
            <p className="w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">2025.12 — 2026.12</p>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
              近一年
              <br />
              人氣女優
              <span className="text-accent"> {stars.length} </span>選
            </h1>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              整理近一年（2025/12–2026/12）受到關注的 {stars.length} 位女優，附上基本資料與公開授權照片。
            </p>
            <a
              href="#list"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
            >
              查看一覽 <span aria-hidden>↓</span>
            </a>
          </div>

          {/* 數字卡 */}
          <div className="animate-fade-up rounded-3xl bg-ink p-8 text-white [animation-delay:100ms]">
            <p className="text-sm text-white/60">介紹女優</p>
            <p className="mt-2 text-6xl font-black tracking-tight">{stars.length}</p>
            <p className="mt-4 text-sm text-white/60">位，排列不分先後</p>
          </div>
          <div className="animate-fade-up rounded-3xl bg-accent p-8 text-white [animation-delay:200ms]">
            <p className="text-sm text-white/80">公開授權照片</p>
            <p className="mt-2 text-6xl font-black tracking-tight">{photoCount}</p>
            <p className="mt-4 text-sm text-white/80">張，皆來自 Wikimedia Commons</p>
          </div>

          {/* 圓形頭像 */}
          <div className="animate-fade-up rounded-3xl bg-white p-6 shadow-sm ring-1 ring-line [animation-delay:300ms] md:col-span-3">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
              {stars.map((s) => (
                <Link
                  key={s.slug}
                  href={`/stars/${s.slug}`}
                  title={s.name}
                  className="group flex flex-col items-center gap-2"
                >
                  <span className="relative block h-14 w-14 overflow-hidden rounded-full ring-2 ring-white shadow-md transition group-hover:scale-110 group-hover:ring-accent sm:h-16 sm:w-16">
                    <Image src={s.photos[0].src} alt={s.name} fill sizes="64px" className="object-cover object-top" />
                  </span>
                  <span className="hidden text-[11px] text-muted group-hover:text-ink sm:block">{s.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 一覽 ── */}
      <section id="list" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-accent">Actresses</p>
            <h2 className="mt-1 text-4xl font-black tracking-tight">女優一覽</h2>
          </div>
          <p className="max-w-sm text-sm text-muted">排列不分先後。點「更多」查看介紹與更多照片。</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stars.map((s) => (
            <StarCard key={s.slug} star={s} />
          ))}
        </div>
      </section>

      {/* ── 資料來源 & 關於 ── */}
      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-2">
        <div id="sources" className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-line">
          <h2 className="text-xl font-bold tracking-tight">資料來源</h2>
          <ol className="mt-5 space-y-4 text-sm">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-line underline-offset-4 hover:text-accent">
                  {s.title}
                </a>
                <p className="mt-1 text-muted">
                  {s.outlet} · {s.date}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div id="about" className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-line">
          <h2 className="text-xl font-bold tracking-tight">關於本站</h2>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
            <p>這是一個使用 Next.js（App Router）與 Tailwind CSS 製作的練習網站。</p>
            <p>
              女優的基本資料與經歷整理自日文維基百科，排列不分先後，資料截至 2026 年 12 月。
            </p>
            <p>照片全部來自 Wikimedia Commons 的公開授權照片（CC BY／CC BY-SA），不使用作品截圖或官方宣傳照。</p>
          </div>
        </div>
      </section>
    </main>
  );
}
