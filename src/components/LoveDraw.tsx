"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { stars } from "@/data/stars";

type Level = {
  name: string;
  weight: number;
  hearts: number;
  gradient: string;
  messages: string[];
};

const LEVELS: Level[] = [
  {
    name: "大吉",
    weight: 10,
    hearts: 5,
    gradient: "from-rose-400 via-pink-500 to-fuchsia-500",
    messages: [
      "桃花朵朵開！今天的你特別有魅力，想傳的訊息就勇敢傳出去吧。",
      "心動指數爆表，適合約會、告白，或是主動找那個人聊聊天。",
    ],
  },
  {
    name: "中吉",
    weight: 20,
    hearts: 4,
    gradient: "from-pink-300 to-rose-500",
    messages: [
      "感情運穩定上升，一句真心的關心，會讓對方記很久。",
      "今天容易遇到聊得來的人，多參加聚會會有好事發生。",
    ],
  },
  {
    name: "小吉",
    weight: 30,
    hearts: 3,
    gradient: "from-orange-200 to-pink-400",
    messages: [
      "小小的甜蜜正在醞釀，別急，順其自然最好。",
      "適合整理自己的外表和心情，好的狀態會吸引好的緣分。",
    ],
  },
  {
    name: "平",
    weight: 25,
    hearts: 2,
    gradient: "from-zinc-200 to-zinc-400",
    messages: [
      "感情平靜無波，把時間留給自己，也是一種浪漫。",
      "今天適合和朋友相處，愛情的事明天再想也不遲。",
    ],
  },
  {
    name: "小凶",
    weight: 15,
    hearts: 1,
    gradient: "from-sky-200 to-indigo-400",
    messages: [
      "今天容易說錯話，回訊息前先讀兩遍再按送出。",
      "情緒比較敏感，別翻舊帳，早點休息會比較好。",
    ],
  },
];

const GOOD = ["主動傳訊息", "穿喜歡的衣服", "約吃甜點", "說謝謝", "早點睡", "認真聽對方說話", "整理房間"];
const BAD = ["已讀不回", "翻舊帳", "熬夜滑手機", "亂吃醋", "比較前任", "情緒性發文"];
const COLORS = [
  { name: "粉紅色", hex: "#f472b6" },
  { name: "珊瑚色", hex: "#ff5a4e" },
  { name: "薰衣草紫", hex: "#a78bfa" },
  { name: "天空藍", hex: "#38bdf8" },
  { name: "奶油黃", hex: "#fde68a" },
  { name: "薄荷綠", hex: "#6ee7b7" },
];

type Fortune = {
  date: string;
  level: number;
  message: number;
  good: string[];
  bad: string[];
  luckyNumber: number;
  color: number;
  star: number;
};

const STORAGE_KEY = "love-fortune";

/** 以台灣時間判斷「今天」 */
function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date());
}

function pick<T>(arr: T[], n: number) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

const rand = (n: number) => Math.floor(Math.random() * n);

function drawFortune(): Fortune {
  const total = LEVELS.reduce((s, l) => s + l.weight, 0);
  let r = Math.random() * total;
  let level = 0;
  for (; level < LEVELS.length - 1; level++) {
    r -= LEVELS[level].weight;
    if (r < 0) break;
  }
  return {
    date: today(),
    level,
    message: rand(LEVELS[level].messages.length),
    good: pick(GOOD, 2),
    bad: pick(BAD, 2),
    luckyNumber: rand(99) + 1,
    color: rand(COLORS.length),
    star: rand(stars.length),
  };
}

function loadToday(): Fortune | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const f = JSON.parse(raw) as Fortune;
    return f.date === today() && LEVELS[f.level] && stars[f.star] ? f : null;
  } catch {
    return null;
  }
}

type Phase = "idle" | "drawing" | "result";

export default function LoveDraw() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [alreadyDrawn, setAlreadyDrawn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openDialog = () => {
    const saved = loadToday();
    setFortune(saved);
    setAlreadyDrawn(saved != null);
    setPhase(saved ? "result" : "idle");
    setOpen(true);
  };

  const close = () => {
    clearTimeout(timer.current);
    if (phase === "drawing") setPhase("result");
    setOpen(false);
  };

  const draw = () => {
    if (loadToday()) return; // 一天只能抽一次（例如在另一個分頁抽過了）
    const f = drawFortune();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(f));
    setFortune(f);
    setPhase("drawing");
    timer.current = setTimeout(() => setPhase("result"), 1600);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const level = fortune ? LEVELS[fortune.level] : null;
  const color = fortune ? COLORS[fortune.color] : null;
  const star = fortune ? stars[fortune.star] : null;

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-xl shadow-black/20 transition hover:scale-105 hover:bg-accent active:scale-95"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-base">♥</span>
        今日戀愛運
      </button>

      {open && (
        <div
          className="animate-love-fade fixed inset-0 z-[60] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="love-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-8 text-center shadow-2xl ring-1 ring-line"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent-soft to-transparent" />
            <button
              type="button"
              onClick={close}
              aria-label="關閉"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-canvas hover:text-ink"
            >
              ✕
            </button>

            <p className="relative text-xs font-semibold tracking-[0.3em] text-accent">LOVE FORTUNE</p>
            <h2 id="love-title" className="relative mt-1 text-2xl font-black tracking-tight">
              今日戀愛運
            </h2>

            {phase !== "result" && (
              <div className="relative mt-8 flex flex-col items-center">
                <LoveTube shaking={phase === "drawing"} />
                {phase === "idle" ? (
                  <>
                    <p className="mt-6 text-muted">想著心裡的那個人，按下按鈕抽出今天的戀愛籤。</p>
                    <button
                      type="button"
                      onClick={draw}
                      className="mt-6 rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-lg shadow-accent/30 transition hover:scale-105 active:scale-95"
                    >
                      開始抽籤
                    </button>
                  </>
                ) : (
                  <p className="mt-6 animate-pulse text-muted" aria-live="polite">
                    搖籤中……
                  </p>
                )}
              </div>
            )}

            {phase === "result" && fortune && level && color && star && (
              <div className="animate-love-reveal relative mt-6" aria-live="polite">
                <div
                  className={`mx-auto grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br ${level.gradient} shadow-lg ring-8 ring-accent-soft`}
                >
                  <span className="text-5xl font-black text-white drop-shadow">{level.name}</span>
                </div>

                <p className="mt-4 text-xl tracking-widest text-accent" aria-label={`愛心指數 ${level.hearts} / 5`}>
                  {"♥".repeat(level.hearts)}
                  <span className="text-line">{"♥".repeat(5 - level.hearts)}</span>
                </p>

                <LevelScale active={fortune.level} />

                <p className="mt-6 leading-relaxed text-ink">{level.messages[fortune.message]}</p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-left text-sm">
                  <div className="rounded-2xl bg-canvas p-4">
                    <p className="font-bold text-accent">宜</p>
                    <p className="mt-1 text-ink">{fortune.good.join("、")}</p>
                  </div>
                  <div className="rounded-2xl bg-canvas p-4">
                    <p className="font-bold text-muted">忌</p>
                    <p className="mt-1 text-ink">{fortune.bad.join("、")}</p>
                  </div>
                  <div className="rounded-2xl bg-canvas p-4">
                    <p className="font-bold text-muted">幸運數字</p>
                    <p className="mt-1 font-mono text-xl font-bold">{fortune.luckyNumber}</p>
                  </div>
                  <div className="rounded-2xl bg-canvas p-4">
                    <p className="font-bold text-muted">幸運色</p>
                    <p className="mt-1 flex items-center gap-2 font-semibold">
                      <span className="h-4 w-4 rounded-full ring-1 ring-line" style={{ background: color.hex }} />
                      {color.name}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/stars/${star.slug}`}
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center gap-3 rounded-2xl bg-canvas p-3 text-left text-sm transition hover:bg-accent-soft"
                >
                  <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
                    <Image src={star.photos[0].src} alt={star.name} fill sizes="48px" className="object-cover object-top" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-muted">今日幸運女優</span>
                    <span className="font-semibold">{star.name}</span>
                  </span>
                  <span className="text-muted">→</span>
                </Link>

                <p className="mt-6 text-sm text-muted">
                  {alreadyDrawn ? "你今天已經抽過囉！" : "今天的籤已經抽好了！"}明天 00:00 後可以再抽一次。
                </p>
              </div>
            )}

            <p className="relative mt-6 text-xs text-muted">本籤詩僅供娛樂。</p>
          </div>
        </div>
      )}
    </>
  );
}

/** 籤筒 */
function LoveTube({ shaking }: { shaking: boolean }) {
  return (
    <div className={`relative h-44 w-28 ${shaking ? "animate-love-shake" : ""}`} aria-hidden>
      {[-30, -15, 0, 15, 30].map((x, i) => (
        <div
          key={x}
          className="absolute bottom-16 left-1/2 w-2.5 rounded-t-full bg-gradient-to-b from-pink-200 to-accent"
          style={{
            transform: `translateX(calc(-50% + ${x}px)) rotate(${x / 4}deg)`,
            height: `${88 + ((i * 7) % 20)}px`,
          }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 grid h-28 place-items-center rounded-b-3xl rounded-t-lg border-t-4 border-pink-200 bg-gradient-to-b from-accent to-rose-600 shadow-lg shadow-accent/30">
        <span className="text-4xl text-white">♥</span>
      </div>
    </div>
  );
}

/** 五個等級的位置指示 */
function LevelScale({ active }: { active: number }) {
  return (
    <ol className="mt-4 flex justify-center gap-1.5 text-xs">
      {LEVELS.map((l, i) => (
        <li
          key={l.name}
          className={`rounded-full px-2.5 py-1 ${i === active ? "bg-ink font-bold text-white" : "bg-canvas text-muted"}`}
        >
          {l.name}
        </li>
      ))}
    </ol>
  );
}
