import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NEWS } from "@/data/news";
import { getStar } from "@/data/stars";

export const metadata: Metadata = {
  title: "新聞動向｜人氣女優名鑑",
  description: "近期日本 AV 女優的新聞動向整理，附原始報導來源。",
};

export default function NewsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-20 pt-12">
      <div className="animate-fade-up">
        <p className="text-sm font-semibold text-accent">News</p>
        <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">新聞動向</h1>
        <p className="mt-4 max-w-xl text-muted">整理近期女優相關的新聞，內容以各報導為準，每則都附上原始來源。</p>
      </div>

      {/* 目錄 */}
      <nav className="mt-10 grid gap-3 sm:grid-cols-2">
        {NEWS.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line transition hover:ring-accent"
          >
            <p className="flex items-center gap-2 text-xs text-muted">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-semibold text-accent">{n.tag}</span>
              <time dateTime={n.date}>{n.date.replaceAll("-", ".")}</time>
            </p>
            <p className="mt-3 font-bold leading-snug group-hover:text-accent">{n.title}</p>
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-8">
        {NEWS.map((n) => {
          const related = n.related.map(getStar).filter((s) => s != null);
          return (
            <article
              key={n.id}
              id={n.id}
              className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-line sm:p-10"
            >
              <p className="flex items-center gap-2 text-sm text-muted">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">{n.tag}</span>
                <time dateTime={n.date}>{n.date.replaceAll("-", ".")}</time>
              </p>
              <h2 className="mt-4 text-2xl font-black leading-snug tracking-tight sm:text-3xl">{n.title}</h2>
              <p className="mt-4 border-l-4 border-accent pl-4 font-medium leading-relaxed">{n.summary}</p>

              <div className="mt-6 space-y-4 leading-relaxed text-zinc-700">
                {n.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {related.length > 0 && (
                <div className="mt-8">
                  <p className="text-sm font-semibold text-muted">本站相關女優</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {related.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/stars/${s.slug}`}
                        className="flex items-center gap-2 rounded-full bg-canvas py-1 pl-1 pr-4 text-sm font-medium transition hover:bg-accent-soft hover:text-accent"
                      >
                        <span className="relative block h-8 w-8 overflow-hidden rounded-full">
                          <Image src={s.photos[0].src} alt={s.name} fill sizes="32px" className="object-cover object-top" />
                        </span>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-sm font-semibold text-muted">資料來源</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {n.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-line underline-offset-4 hover:text-accent"
                      >
                        {s.title}
                      </a>
                      <span className="text-muted">
                        {" "}
                        — {s.outlet} · {s.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
