import Link from "next/link";

const navItems = [
  { href: "/#list", label: "女優一覽" },
  { href: "/news", label: "新聞" },
  { href: "/#sources", label: "資料來源" },
  { href: "/#about", label: "關於本站" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line bg-white/80 pl-5 pr-2 shadow-sm backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-white">18+</span>
          <span className="hidden font-semibold tracking-tight sm:inline">人氣女優名鑑</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted transition hover:bg-canvas hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
