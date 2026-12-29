import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Parallax from "@/components/Parallax";
import { getStar, LICENSE_URL, stars } from "@/data/stars";

export async function generateStaticParams() {
  return stars.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stars/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getStar(slug);
  if (!s) return {};
  return { title: `${s.name}｜人氣女優名鑑`, description: s.intro };
}

export default function StarPage({ params }: PageProps<"/stars/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto mt-10 h-[70vh] w-full max-w-6xl animate-pulse rounded-3xl bg-white" />}>
      <StarDetail params={params} />
    </Suspense>
  );
}

async function StarDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const star = getStar(slug);
  if (!star) notFound();

  const index = stars.findIndex((s) => s.slug === star.slug);
  const prev = stars[index - 1];
  const next = stars[index + 1];
  const main = star.photos[0];

  return (
    <main className="relative flex-1 overflow-x-clip">
      {/* 背景柔和色塊（僅裝飾） */}
      <Parallax speed={0.25} className="pointer-events-none absolute -right-40 top-0">
        <div className="h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-3xl" />
      </Parallax>

      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-10">
        <Link
          href="/#list"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-muted shadow-sm ring-1 ring-line transition hover:text-ink"
        >
          ← 返回一覽
        </Link>

        <div className="mt-8 grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* 主照片 */}
          <figure className="rounded-3xl bg-white p-3 shadow-sm ring-1 ring-line">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-canvas">
              <Image src={main.src} alt={`${star.name}的照片`} fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-contain" />
            </div>
            <PhotoCredit photo={main} cropped />
          </figure>

          <div className="space-y-4">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-line">
              <h1 className="text-5xl font-black tracking-tight sm:text-6xl">{star.name}</h1>
              <p className="mt-2 text-muted">
                {star.kana}
                {star.born && ` · ${star.born} 年生`}
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: "身高", value: `${star.height}`, unit: "cm" },
                  { label: "罩杯", value: star.cup, unit: "cup" },
                  { label: "三圍（B-W-H）", value: star.sizes.join("-"), unit: "cm" },
                ].map((d) => (
                  <div key={d.label} className="rounded-2xl bg-canvas p-4">
                    <dt className="text-xs text-muted">{d.label}</dt>
                    <dd className="mt-1 text-2xl font-black tracking-tight">
                      {d.value}
                      <span className="ml-1 text-xs font-medium text-muted">{d.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-muted">身高、三圍、罩杯皆為日文維基百科記載的公開資料。</p>
              <p className="mt-6 leading-loose text-zinc-700">{star.intro}</p>
            </div>

            <a
              href={star.wiki}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium shadow-sm ring-1 ring-line transition hover:text-accent"
            >
              日文維基百科 ↗
            </a>
          </div>
        </div>
      </section>

      {/* 更多照片：未裁切的原圖，依原始比例呈現 */}
      {star.gallery.length > 0 && (
        <section className="relative mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-black tracking-tight">更多照片</h2>
            <p className="text-sm text-muted">共 {star.gallery.length} 張</p>
          </div>
          <div className="gap-5 sm:columns-2 lg:columns-3">
            {star.gallery.map((p, i) => (
              <figure key={p.src} className="mb-5 break-inside-avoid rounded-3xl bg-white p-3 shadow-sm ring-1 ring-line">
                <Image
                  src={p.src}
                  alt={`${star.name}的原始照片 ${i + 1}`}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full rounded-2xl"
                />
                <PhotoCredit photo={p} cropped={p.cropped} />
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 上一位／下一位 */}
      <nav className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 sm:grid-cols-2">
        {prev ? <NavCard star={prev} label="← 上一位" /> : <span />}
        {next && <NavCard star={next} label="下一位 →" alignRight />}
      </nav>
    </main>
  );
}

function NavCard({ star, label, alignRight }: { star: (typeof stars)[number]; label: string; alignRight?: boolean }) {
  return (
    <Link
      href={`/stars/${star.slug}`}
      className={`group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-line transition hover:shadow-lg ${
        alignRight ? "flex-row-reverse text-right" : ""
      }`}
    >
      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
        <Image src={star.photos[0].src} alt="" fill sizes="56px" className="object-cover object-top" />
      </span>
      <span>
        <span className="block text-xs text-muted">{label}</span>
        <span className="block text-lg font-bold tracking-tight group-hover:text-accent">{star.name}</span>
      </span>
    </Link>
  );
}

function PhotoCredit({
  photo,
  cropped = false,
}: {
  photo: { author: string; date: string; license: string; source: string };
  cropped?: boolean;
}) {
  return (
    <figcaption className="px-2 pb-1 pt-3 text-xs leading-relaxed text-muted">
      <a href={photo.source} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-accent">
        {photo.author}
      </a>
      ，{photo.date} 攝 ·{" "}
      <a href={LICENSE_URL[photo.license]} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-accent">
        {photo.license}
      </a>
      {cropped && "（經裁切）"} · Wikimedia Commons
    </figcaption>
  );
}
