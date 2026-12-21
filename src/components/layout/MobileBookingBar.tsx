import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";

/**
 * نوار ثابت رزرو در موبایل.
 * پابرگ در موبایل padding-bottom بزرگ‌تری دارد (pb-28) تا این نوار روی محتوا یا پابرگ نیفتد.
 */
export default function MobileBookingBar({ phone }: { phone: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sea-900/10 bg-shell/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-14px_30px_-20px_rgba(18,59,80,0.45)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <Link href="/contact#booking" className="btn btn-primary flex-1 px-4 py-3 text-sm">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          رزرو اقامت
        </Link>
        <a href={`tel:${phone}`} className="btn btn-outline px-4 py-3 text-sm" aria-label="تماس تلفنی با هتل">
          <Phone className="h-4 w-4" aria-hidden="true" />
          تماس
        </a>
      </div>
    </div>
  );
}
