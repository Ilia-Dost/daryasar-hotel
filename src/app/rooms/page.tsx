import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import RoomRow from "@/components/rooms/RoomRow";
import CtaBand from "@/components/home/CtaBand";
import { getRooms, getSiteSettings } from "@/lib/api";
import { toPersianDigits } from "@/lib/format";

const title = "اتاق‌ها و نرخ‌ها";
const description =
  "سه گونه اتاق در هتل دریاسَر چابهار: اتاق استاندارد، اتاق دلوکس رو به دریا و سوئیت خانوادگی؛ با تصاویر، ظرفیت، امکانات و نرخ هر شب. نرخ‌ها نمایشی‌اند و هنگام تأیید رزرو نهایی می‌شوند.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/rooms" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/rooms",
    images: [{ url: "/images/rooms/deluxe-1.jpg", alt: "اتاق دلوکس رو به دریا در هتل دریاسَر" }],
  },
};

const included = ["صبحانهٔ محلی در همهٔ اتاق‌ها", "اینترنت پرسرعت و پارکینگ اختصاصی", "هماهنگی تورهای اطراف چابهار"];

export default async function RoomsPage() {
  const [site, rooms] = await Promise.all([getSiteSettings(), getRooms()]);

  return (
    <>
      <PageHero
        eyebrow="اقامت در دریاسَر"
        title="اتاق‌ها و نرخ‌ها"
        description="سه گونه اقامت، از یک اتاق ساده و روشن تا سوئیتی دو اتاقه برای خانواده؛ همه با فاصله‌ای کوتاه از آب. این‌جا می‌توانید نرخ‌ها، ظرفیت و امکانات هر اتاق را ببینید و مستقیم درخواست رزرو بفرستید."
        image="/images/rooms/deluxe-1.jpg"
        imageAlt="اتاق دلوکس رو به دریا با تخت مرتب و پنجرهٔ رو به ساحل"
      >
        <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-sand-200/20 bg-sea-950/40 px-4 py-2.5 text-xs leading-6 text-sand-100/80 backdrop-blur-sm">
          <span>
            {toPersianDigits(rooms.length)} گونه اتاق
          </span>
          <span className="h-1 w-1 rounded-full bg-brass-400" aria-hidden="true" />
          <span>نرخ‌ها نمایشی‌اند؛ نرخ نهایی هنگام تأیید اعلام می‌شود</span>
        </p>
      </PageHero>

      <section className="container-page pt-12 sm:pt-16" aria-labelledby="rooms-list-title">
        <div className="flex flex-col gap-5 border-b border-sea-900/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">یک نگاه</p>
            <h2 id="rooms-list-title" className="mt-3 text-[1.6rem] leading-[1.45] sm:text-[2rem]">
              کدام اتاق برای سفر شماست؟
            </h2>
            <p className="mt-3 text-[15px] leading-8 text-ink/75">
              اگر فقط جای آرامی برای خواب می‌خواهید، استاندارد کافی است. اگر صبح‌ها با صدای موج بیدار می‌شوید، دلوکس
              رو به دریا را انتخاب کنید و اگر با خانواده سفر می‌کنید، سوئیت دو اتاقه جا و آرامش بیشتری دارد.
            </p>
          </div>
          <ul className="flex flex-col gap-2 text-[13.5px] leading-7 text-ink/75">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brass-700" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 sm:mt-16">
          {rooms.map((room, index) => (
            <RoomRow key={room.slug} room={room} index={index} total={rooms.length} />
          ))}
        </div>
      </section>

      <CtaBand site={site} />
    </>
  );
}
