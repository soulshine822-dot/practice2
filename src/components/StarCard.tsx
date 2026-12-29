import Image from "next/image";
import Link from "next/link";
import type { Star } from "@/data/stars";

/** 首頁卡片：照片、名字與基本資料，其餘資料在「更多」 */
export default function StarCard({ star }: { star: Star }) {
  const photo = star.photos[0];
  return (
    <Link
      href={`/stars/${star.slug}`}
      className="group flex flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-canvas">
        {/* 照片本身就是 4:5，與框的比例相同，不會被裁切 */}
        <Image
          src={photo.src}
          alt={`${star.name}的照片`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="text-lg font-bold tracking-tight">{star.name}</h3>
        <p className="text-xs text-muted">{star.kana}</p>
        <dl className="mt-3 grid grid-cols-3 gap-1.5 text-center">
          <Stat label="身高" value={`${star.height}`} unit="cm" />
          <Stat label="罩杯" value={star.cup} unit="cup" />
          <Stat label="三圍" value={star.sizes.join("-")} />
        </dl>
        <span className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm font-medium text-muted transition group-hover:text-ink">
          更多
          <span className="grid h-7 w-7 place-items-center rounded-full bg-canvas transition group-hover:bg-ink group-hover:text-white">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="rounded-xl bg-canvas px-1 py-2">
      <dt className="text-[10px] text-muted">{label}</dt>
      <dd className="mt-0.5 whitespace-nowrap text-sm font-bold leading-none">
        {value}
        {unit && <span className="ml-0.5 text-[10px] font-medium text-muted">{unit}</span>}
      </dd>
    </div>
  );
}
