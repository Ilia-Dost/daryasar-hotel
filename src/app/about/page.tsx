import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Info, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/home/CtaBand";
import { getRooms, getSiteSettings } from "@/lib/api";
import { formatNumber, toPersianDigits } from "@/lib/format";

const title = "دربارهٔ دریاسَر";
const description =
  "داستان هتل دریاسَر؛ اقامتگاهی کوچک و آرام در حاشیهٔ دریای عمان در چابهار با اتاق‌هایی رو به آب، رستورانی که ماهی را همان روز از بازار می‌گیرد و فاصله‌ای کوتاه تا کوه‌های مریخی و تالاب لیپار.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/about",
    images: [{ url: "/images/about/dusk-bay.jpg", alt: "غروب خلیج چابهار و قایق‌های ماهیگیری" }],
  },
};

const principles = [
  {
    title: "آرامش، بی‌اضافه",
    text: "لابی پرصدا، برنامهٔ شلوغ و خدماتی که کسی نخواسته، جایی در دریاسَر ندارند. تمرکز ما روی چیزهای پایه‌ای است: تخت راحت، اتاق تمیز، هوای تازه و صبحانه‌ای که با آرامش خورده شود.",
  },
  {
    title: "از بازار همان روز",
    text: "ماهی و غذاهای دریایی رستوران از بازار چابهار و صید روز تهیه می‌شوند. صبحانه هم محلی است؛ نان تازه، پنیر، مربای خانگی و چای پررنگ.",
  },
  {
    title: "مسیر را می‌شناسیم",
    text: "کوه‌های مریخی، تالاب لیپار، جنگل حرا و ساحل صدفی را می‌شناسیم و می‌دانیم هر کدام را در چه ساعتی از روز باید دید. اگر بخواهید، همراه‌تان می‌آییم.",
  },
];

// قاب‌های تصویری صفحهٔ درباره — از تصاویر آزاد ویکی‌مدیا (اعتبار در /credits)
const frames = [
  { src: "/images/about/lipar-birds.jpg", title: "تالاب لیپار", caption: "صورتی در دل کویر و دریا" },
  { src: "/images/about/coast-road.jpg", title: "جادهٔ ساحلی", caption: "مسیر چابهار به بریس" },
  { src: "/images/about/hara-lagoon.jpg", title: "جنگل حرا", caption: "درختانی که با جزر و مد نفس می‌کشند" },
  { src: "/images/about/martian-ridge.jpg", title: "کوه‌های مریخی", caption: "لایه‌های سنگی، شبیه سیاره‌ای دیگر" },
];

export default async function AboutPage() {
  const [site, rooms] = await Promise.all([getSiteSettings(), getRooms()]);
  const paragraphs = site.aboutText
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  const minPrice = rooms.length > 0 ? Math.min(...rooms.map((room) => room.pricePerNight)) : null;

  return (
    <>
      <PageHero
        eyebrow="دربارهٔ ما"
        title={site.aboutTitle}
        description={site.description}
        image="/images/about/dusk-bay.jpg"
        imageAlt="غروب خلیج چابهار در کنار اسکلهٔ ماهیگیری"
      />

      {/* داستان + نگاه کلی */}
      <section className="container-page pt-14 sm:pt-20" aria-labelledby="story-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">داستان ما</p>
            <h2 id="story-title" className="mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
              هتلی کوچک، کنار دریای بزرگ
            </h2>
            <div className="mt-6 space-y-5 text-[15.5px] leading-9 text-ink/80 sm:text-base">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[1.75rem] border border-sea-900/10 bg-sand-50 p-7 sm:p-8">
              <h3 className="text-base font-bold text-sea-900">در یک نگاه</h3>
              <dl className="mt-5 space-y-5 text-sm leading-7">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-mist">موقعیت</dt>
                    <dd className="mt-0.5 font-semibold text-sea-900">
                      {site.city}، {site.address}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-mist">ساعت ورود و خروج</dt>
                    <dd className="mt-0.5 font-semibold text-sea-900">
                      ورود از {site.checkInTime} · خروج تا {site.checkOutTime}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-mist">اتاق‌ها و نرخ شروع</dt>
                    <dd className="mt-0.5 font-semibold text-sea-900">
                      {toPersianDigits(rooms.length)} گونه اتاق
                      {minPrice !== null ? ` · از ${formatNumber(minPrice)} تومان هر شب` : ""}
                    </dd>
                  </div>
                </div>
              </dl>
              <Link href="/rooms" className="btn btn-outline btn-sm mt-7">
                دیدن اتاق‌ها و نرخ‌ها
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* قاب‌های اطراف */}
      <section className="container-page pt-16 sm:pt-20" aria-labelledby="frames-title">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">اطراف دریاسَر</p>
            <h2 id="frames-title" className="mt-3 text-[1.6rem] leading-[1.4] sm:text-[2rem]">
              چشم‌اندازهایی که در یک نیم‌روز می‌بینید
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-mist">
            عکس‌ها از ویکی‌مدیا کامنز با مجوز آزاد هستند و نمونه‌ای از مناظر منطقه‌اند.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {frames.map((frame, index) => (
            <figure
              key={frame.src}
              className={`group ${index % 2 === 1 ? "lg:mt-12" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand-100">
                <Image
                  src={frame.src}
                  alt={`${frame.title} — ${frame.caption}`}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,38,52,0.72)_0%,transparent_45%)]"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-shell">
                  <span className="block text-base font-bold">{frame.title}</span>
                  <span className="mt-0.5 block text-xs leading-6 text-sand-100/80">{frame.caption}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* اصول میزبانی */}
      <section className="mt-20 bg-sand-50 py-20 sm:mt-24 sm:py-24" aria-labelledby="principles-title">
        <div className="container-page">
          <SectionHeading
            eyebrow="نگاه ما"
            title="سه اصل ساده برای میزبانی"
            titleId="principles-title"
            description="دریاسَر یک برند زنجیره‌ای نیست؛ یک اقامتگاه کوچک است و می‌خواهد همین‌طور بماند. این سه اصل، راهنمای کار ماست."
          />
          <ol className="mt-11 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {principles.map((item, index) => (
              <li key={item.title} className="border-t border-sea-900/15 pt-6">
                <span className="text-[2.5rem] leading-none font-extrabold text-brass-500/80">
                  {toPersianDigits(String(index + 1).padStart(2, "0"))}
                </span>
                <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-8 text-ink/75">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* شفافیت نمایشی */}
      <section className="container-page pt-14 sm:pt-16" aria-labelledby="demo-title">
        <div className="flex flex-col gap-5 rounded-[1.75rem] border border-brass-500/40 bg-shell p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brass-500/50 text-brass-700">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="demo-title" className="text-xl font-bold sm:text-2xl">
                این وب‌سایت یک نمونهٔ نمایشی است
              </h2>
              <p className="mt-2.5 max-w-3xl text-sm leading-8 text-ink/75">
                «هتل دریاسَر» یک هتل واقعی نیست؛ این سایت برای نمایش طراحی و امکانات یک وب‌سایت هتل ساخته شده است.
                نام هتل، نشانی، شماره‌های تماس، نرخ‌ها، امکانات و روایت‌های مهمانان همگی نمایشی‌اند. تصاویر از
                ویکی‌مدیا کامنز با مجوز آزاد انتخاب شده‌اند و عکس اختصاصی ملک نیستند. فرم رزرو فقط یک درخواست
                غیرقطعی ثبت می‌کند و پرداخت آنلاین ندارد.
              </p>
            </div>
          </div>
          <Link href="/credits" className="btn btn-outline btn-sm shrink-0 lg:ms-auto">
            اعتبار و مجوز تصاویر
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand site={site} />
    </>
  );
}
