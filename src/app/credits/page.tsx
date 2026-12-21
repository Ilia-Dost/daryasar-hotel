import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import TideMark from "@/components/ui/TideMark";
import { toPersianDigits } from "@/lib/format";
import creditsRaw from "@/data/image-credits.json";

interface CreditEntry {
  title: string;
  key: string;
  width?: number;
  height?: number;
  origWidth?: number;
  origHeight?: number;
  page: string;
  license: string;
  licenseUrl?: string;
  artist?: string;
  credit?: string;
  desc?: string;
}

const credits = creditsRaw as unknown as Record<string, CreditEntry>;
const entries = Object.values(credits);

const GROUPS: { id: string; label: string; blurb: string }[] = [
  { id: "hero", label: "هیروی صفحهٔ نخست", blurb: "تصویر اصلی بالای صفحهٔ خانه" },
  { id: "about", label: "دربارهٔ ما و بخش معرفی", blurb: "قاب‌های داستان هتل و مناظر اطراف" },
  { id: "destinations", label: "جاذبه‌های اطراف", blurb: "کوه‌های مریخی، تالاب لیپار، جنگل حرا و دریای عمان" },
  { id: "rooms", label: "اتاق‌ها", blurb: "تصاویر اتاق استاندارد، دلوکس و سوئیت خانوادگی" },
  { id: "gallery", label: "گالری تصاویر", blurb: "فضاهای هتل، غذاها و طبیعت ساحل" },
];

const title = "اعتبار تصاویر";
const description =
  "فهرست عکاسان، مجوزها و منابع تصاویر استفاده‌شده در وب‌سایت نمایشی هتل دریاسَر؛ همهٔ تصاویر از ویکی‌مدیا کامنز با مجوز آزاد انتخاب شده‌اند.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/credits" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/credits",
    images: [{ url: "/images/hero/hero-coast.jpg", alt: "ساحل چابهار در کنار دریای عمان" }],
  },
};

export default function CreditsPage() {
  return (
    <>
      {/* سربرگ ساده بدون تصویر */}
      <section className="relative isolate overflow-hidden bg-sea-950 text-shell">
        <TideMark className="pointer-events-none absolute -top-12 -left-8 h-72 w-72 text-sand-200/[0.06] sm:h-96 sm:w-96" />
        <div className="container-page relative pt-20 pb-16 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-light">اعتبار و مجوزها</p>
            <h1 className="mt-5 text-[2rem] leading-[1.35] font-extrabold text-shell sm:text-[2.75rem]">
              اعتبار تصاویر
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-9 text-sand-100/80">
              همهٔ تصاویر این وب‌سایت نمایشی از ویکی‌مدیا کامنز و با مجوزهای آزاد (Creative Commons) انتخاب شده‌اند.
              این صفحه فهرست کامل عکاسان، مجوزها و پیوند منابع را برای رعایت شرط انتساب و قدردانی از آن‌ها ارائه
              می‌کند.
            </p>
            <p className="mt-4 text-xs text-sand-100/60">
              {toPersianDigits(entries.length)} تصویر · {toPersianDigits(GROUPS.length)} گروه
            </p>
          </div>
        </div>
      </section>

      <section className="container-page pt-12 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* توضیح مجوز */}
          <div className="lg:col-span-4">
            <div className="space-y-4 rounded-[1.75rem] bg-sand-50 p-6 text-sm leading-8 text-ink/80 sm:p-7 lg:sticky lg:top-28">
              <h2 className="text-base font-bold text-sea-900">دربارهٔ مجوز و تغییرات</h2>
              <p>
                مجوزهای Creative Commons به کاررفته (مانند CC BY و CC BY-SA) اجازهٔ استفاده، بازتولید و تغییر اثر را
                به شرط ذکر نام عکاس و مجوز می‌دهند. مجوزهای BY-SA همچنین ایجاب می‌کنند آثار اقتباسی با همان مجوز
                به اشتراک گذاشته شوند.
              </p>
              <p>
                تصاویر برای نمایش وب <strong className="font-semibold text-sea-900">تغییر اندازه، برش و فشرده‌سازی</strong>{" "}
                شده‌اند؛ تغییر محتوایی دیگری روی آن‌ها انجام نشده است. متن‌های جایگزین (alt) فارسی و توضیحی هستند.
              </p>
              <p>
                عکس‌ها منظره‌ها و فضاهایی از منطقهٔ چابهار و سواحل مکران را نشان می‌دهند و{" "}
                <strong className="font-semibold text-sea-900">عکس اختصاصی هتل دریاسَر نیستند</strong>، چون این هتل
                یک ملک نمایشی است. در بهره‌برداری واقعی، این تصاویر را با عکس‌های اختصاصی هتل و منطقه جایگزین کنید و
                این صفحه را با اعتبار عکاسان جدید به‌روز کنید.
              </p>
              <Link href="/about" className="text-link text-sm">
                دربارهٔ این نمونهٔ نمایشی
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* فهرست تصاویر */}
          <div className="space-y-14 lg:col-span-8">
            {GROUPS.map((group) => {
              const groupEntries = entries
                .filter((entry) => entry.key.startsWith(`${group.id}/`))
                .sort((a, b) => a.key.localeCompare(b.key));

              if (groupEntries.length === 0) return null;

              return (
                <div key={group.id} id={group.id} className="scroll-mt-28">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-sea-900/10 pb-3">
                    <h2 className="text-xl font-bold sm:text-2xl">{group.label}</h2>
                    <p className="text-xs text-mist">
                      {toPersianDigits(groupEntries.length)} تصویر · {group.blurb}
                    </p>
                  </div>

                  <ul className="divide-y divide-sea-900/10">
                    {groupEntries.map((entry) => (
                      <li key={entry.key} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-5">
                        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-sand-100">
                          <Image
                            src={`/images/${entry.key}.jpg`}
                            alt={entry.desc || entry.title}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold leading-7 text-sea-900">{entry.desc || entry.title}</p>
                          <p className="mt-0.5 truncate text-xs leading-6 text-mist" dir="ltr" title={entry.title}>
                            <bdi>{entry.title.replace(/^File:/, "")}</bdi>
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs leading-6 text-ink/75">
                            <span>
                              عکاس: <span className="font-semibold text-sea-900">{entry.artist || "نامشخص"}</span>
                            </span>
                            <span className="text-sea-900/20" aria-hidden="true">
                              ·
                            </span>
                            {entry.licenseUrl ? (
                              <a
                                href={entry.licenseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-link text-xs"
                              >
                                مجوز {entry.license}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ) : (
                              <span>مجوز {entry.license}</span>
                            )}
                            <span className="text-sea-900/20" aria-hidden="true">
                              ·
                            </span>
                            <a
                              href={entry.page}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link text-xs"
                            >
                              صفحهٔ پرونده در ویکی‌مدیا
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
