import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatNumber, toPersianDigits } from "@/lib/format";
import type { Room } from "@/types";

/**
 * نوار «دفتر نرخ»: سه اتاق و نرخ هر شب به‌صورت یک نوار افقی با خطوط مویی،
 * کمی روی هیرو قرار می‌گیرد تا ریتم صفحه شکسته شود.
 */
export default function RateLedger({ rooms }: { rooms: Room[] }) {
  if (rooms.length === 0) return null;

  return (
    <section aria-label="نرخ اقامت در اتاق‌ها" className="container-page relative z-20 -mt-14 sm:-mt-16">
      <div className="overflow-hidden rounded-3xl border border-sea-900/10 bg-shell shadow-[0_34px_70px_-42px_rgba(18,59,80,0.55)]">
        <div className="flex flex-col gap-1 border-b border-sea-900/10 bg-sand-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <h2 className="text-sm font-bold text-sea-900">دفتر نرخ · هر شب</h2>
          <p className="text-xs leading-6 text-mist">نرخ‌ها نمایشی‌اند؛ نرخ نهایی هنگام تأیید اعلام می‌شود.</p>
        </div>

        <dl className="grid sm:grid-cols-3">
          {rooms.map((room, index) => (
            <div
              key={room.slug}
              className={`flex flex-col gap-1.5 px-6 py-5 sm:px-8 sm:py-6 ${
                index > 0 ? "border-t border-sea-900/10 sm:border-t-0 sm:border-s" : ""
              }`}
            >
              <dt className="flex flex-wrap items-center gap-x-2 text-sm text-mist">
                <span className="font-semibold text-sea-900">{room.name}</span>
                <span className="text-xs text-brass-700">تا {toPersianDigits(room.capacity)} نفر</span>
              </dt>
              <dd>
                <Link
                  href={`/rooms/${room.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  aria-label={`${room.name} — ${formatNumber(room.pricePerNight)} تومان هر شب؛ مشاهدهٔ جزئیات`}
                >
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-[1.55rem] font-extrabold text-sea-900">{formatNumber(room.pricePerNight)}</span>
                    <span className="text-xs text-mist">تومان / شب</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sea-700">
                    جزئیات
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
