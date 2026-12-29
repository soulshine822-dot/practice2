"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  /** 位移速度：正數 = 比捲動慢（像遠景），負數 = 比捲動快（像近景） */
  speed?: number;
  /** 位移方向：y = 上下（預設），x = 左右 */
  axis?: "x" | "y";
  className?: string;
  children?: ReactNode;
};

/**
 * 滾動視差：依照父元素相對於視窗中心的距離，讓內容沿 X 或 Y 軸位移。
 * 量測父元素（而非自己），避免位移影響量測結果。
 * 使用者若開啟「減少動態效果」，則不做位移。
 */
export default function Parallax({ speed = 0.2, axis = "y", className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || speed === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = parent.getBoundingClientRect();
      // 不在畫面附近就不計算
      if (rect.bottom < -300 || rect.top > window.innerHeight + 300) return;
      const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
      const offset = (-distance * speed).toFixed(1);
      el.style.transform = axis === "x" ? `translate3d(${offset}px, 0, 0)` : `translate3d(0, ${offset}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, axis]);

  return (
    <div ref={ref} className={`will-change-transform ${className ?? ""}`}>
      {children}
    </div>
  );
}
