"use client";

import { useSyncExternalStore } from "react";

const KEY = "age-verified";
const EVENT = "age-verified-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** 年齡確認：確認後記在 localStorage，之後不再詢問 */
export default function AgeGate() {
  // 伺服器端一律先顯示遮罩，避免內容在確認前閃現
  const verified = useSyncExternalStore(subscribe, read, () => null) === "1";
  if (verified) return null;

  const confirm = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // 無法寫入時仍讓使用者進入
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-canvas/90 p-4 backdrop-blur-xl">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-title"
        className="animate-fade-up w-full max-w-md rounded-3xl border border-line bg-white p-8 text-center shadow-xl"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent text-lg font-bold text-white">
          18+
        </span>
        <h2 id="age-title" className="mt-6 text-2xl font-bold tracking-tight">
          你已年滿 18 歲嗎？
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          本站介紹成人影片產業的相關人物。內容僅有文字介紹與公開活動照片，不含任何成人影像，但仍僅適合成年人瀏覽。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={confirm}
            className="flex-1 rounded-full bg-ink py-3 font-semibold text-white transition hover:bg-accent"
          >
            我已滿 18 歲，進入
          </button>
          <a
            href="https://www.google.com"
            className="flex-1 rounded-full border border-line py-3 font-semibold text-muted transition hover:border-ink hover:text-ink"
          >
            未滿 18 歲，離開
          </a>
        </div>
      </div>
    </div>
  );
}
