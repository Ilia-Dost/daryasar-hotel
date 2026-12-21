import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  Check,
  Eye,
  Maximize2,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import RoomGallery from "@/components/rooms/RoomGallery";
import CtaBand from "@/components/home/CtaBand";
import { getRoom, getRooms, getSiteSettings } from "@/lib/api";
import { buildWhatsAppUrl } from "@/lib/booking";
import { formatNumber, toPersianDigits } from "@/lib/format";
import type { Room } from "@/types";

interface RoomPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoom(slug);

  if (!room) {
    return { title: "اتاق پیدا نشد" };
  }

  const description = `${room.name} در هتل دریاسَر چابهار — ${room.tagline}. ظرفیت تا ${toPersianDigits(room.capacity)} نفر، نرخ نمایشی ${formatNumber(room.pricePerNight)} تومان به ازای هر شب.`;

  return {
    title: room.name,
    description,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} | هتل دریاسَر`,
      description,
      url: `/rooms/${room.slug}`,
      images: [{ url: room.images[0], alt: `${room.name} — ${room.tagline}` }],
    },
  };
}

function SpecRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sea-900/10 text-brass-700">
        {icon}
      </span>
      <div>
        <dt className="text-xs text-mist">{label}</dt>
        <dd className="mt-0.5 text-sm font-semibold leading-7 text-sea-900">{value}</dd>
      </div>
    </div>
  );
}

export default async function RoomDetailPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const [room, rooms, site] = await Promise.all([getRoom(slug), getRooms(), getSiteSettings()]);

  if (!room) notFound();

  const position = rooms.findIndex((item) => item.slug === room.slug);
  const others = rooms.filter((item) => item.slug !== room.slug);
  const heroImage = room.images[1] ?? room.images[0];
  const whatsappUrl = buildWhatsAppUrl(
    site.whatsapp,
    `سلام، دربارهٔ «${room.name}» در ${site.name} سؤال دارم و می‌خواهم شرایط رزرو را بدانم.`,
  );

  return (
    <>
      <PageHero
        eyebrow={`اتاق‌ها · ${toPersianDigits(position + 1)} از ${toPersianDigits(rooms.length)}`}
        title={room.name}
        description={room.tagline}
        image={heroImage}
        imageAlt={`${room.name} — ${room.tagline}`}
      />

      <section className="container-page pt-12 sm:pt-16" aria-label="جزئیات اتاق">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ستون اصلی */}
          <div className="lg:col-span-7 xl:col-span-8">
            <RoomGallery images={room.images} name={room.name} />

            <div className="mt-10 space-y-4 text-[15.5px] leading-9 text-ink/80">
              {room.description.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-11 text-xl font-bold sm:text-2xl">امکانات و ملزومات این اتاق</h2>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-sea-900/10 pt-5 text-[14.5px] leading-8 text-ink/80 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-sea-700" aria-hidden="true" />
                  {amenity}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex gap-3 rounded-2xl bg-sand-50 p-5 text-sm leading-8 text-ink/75">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brass-500" aria-hidden="true" />
              <p>
                <strong className="font-bold text-sea-900">نکته:</strong> تصاویر و مشخصات این اتاق نمایشی‌اند و برای
                معرفی طراحی سایت آمده‌اند. برای رزرو واقعی، جزئیات دقیق اتاق و نرخ نهایی را هنگام تماس با پذیرش
                تأیید کنید.
              </p>
            </div>
          </div>

          {/* کارت رزرو چسبان */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="rounded-[1.75rem] border border-sea-900/10 bg-shell p-6 shadow-[0_34px_70px_-48px_rgba(18,59,80,0.55)] sm:p-7 lg:sticky lg:top-28">
              <p className="text-xs text-mist">نرخ هر شب</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-1.5">
                <span className="text-[2rem] font-extrabold leading-tight text-sea-900">
                  {formatNumber(room.pricePerNight)}
                </span>
                <span className="text-xs text-mist">تومان</span>
              </p>
              <p className="mt-2 text-xs leading-6 text-mist">
                نرخ نمایشی برای هر شب اقامت؛ نرخ نهایی هنگام تأیید هتل اعلام می‌شود.
              </p>

              <dl className="mt-6 grid gap-4 border-t border-sea-900/10 pt-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <SpecRow
                  icon={<Users className="h-4 w-4" aria-hidden="true" />}
                  label="ظرفیت"
                  value={`حداکثر ${toPersianDigits(room.capacity)} نفر`}
                />
                {room.sizeSqm ? (
                  <SpecRow
                    icon={<Maximize2 className="h-4 w-4" aria-hidden="true" />}
                    label="متراژ"
                    value={`${toPersianDigits(room.sizeSqm)} متر مربع`}
                  />
                ) : null}
                {room.bed ? (
                  <SpecRow
                    icon={<BedDouble className="h-4 w-4" aria-hidden="true" />}
                    label="تخت"
                    value={room.bed}
                  />
                ) : null}
                {room.view ? (
                  <SpecRow
                    icon={<Eye className="h-4 w-4" aria-hidden="true" />}
                    label="چشم‌انداز"
                    value={room.view}
                  />
                ) : null}
              </dl>

              <div className="mt-7 flex flex-col gap-2.5">
                <Link href={`/contact?room=${room.slug}#booking`} className="btn btn-primary w-full">
                  <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
                  رزرو این اتاق
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full"
                >
                  <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                  پرسش در واتساپ
                </a>
              </div>

              <a href={`tel:${site.phoneHref}`} className="text-link mt-4 justify-center text-sm">
                <Phone className="h-4 w-4" aria-hidden="true" />
                تماس با پذیرش: <bdi dir="ltr">{site.phone}</bdi>
              </a>

              <p className="mt-5 border-t border-sea-900/10 pt-4 text-xs leading-7 text-mist">
                ثبت درخواست رزرو قطعی نیست؛ پس از هماهنگی تلفنی یا واتساپی و تأیید پذیرش نهایی می‌شود. پرداخت
                آنلاین در سایت انجام نمی‌شود.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* سایر اتاق‌ها */}
      {others.length > 0 ? (
        <section className="container-page pt-20 sm:pt-24" aria-labelledby="other-rooms-title">
          <SectionHeading
            eyebrow="گونه‌های دیگر اقامت"
            title="شاید یکی از این‌ها بیشتر به سفرتان بخورد"
            titleId="other-rooms-title"
          />
          <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {others.map((other: Room) => (
              <article key={other.slug} className="group">
                <Link
                  href={`/rooms/${other.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden rounded-3xl bg-sand-100"
                  aria-label={`جزئیات ${other.name}`}
                >
                  {other.images[0] ? (
                    <Image
                      src={other.images[0]}
                      alt={`${other.name} — ${other.tagline}`}
                      fill
                      sizes="(min-width: 640px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : null}
                </Link>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">
                      <Link href={`/rooms/${other.slug}`} className="transition-colors hover:text-sea-700">
                        {other.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-ink/70">{other.tagline}</p>
                  </div>
                  <p className="flex shrink-0 items-baseline gap-1.5">
                    <span className="text-lg font-extrabold text-sea-900">{formatNumber(other.pricePerNight)}</span>
                    <span className="text-xs text-mist">تومان / شب</span>
                  </p>
                </div>
                <Link href={`/rooms/${other.slug}`} className="text-link mt-4 text-sm">
                  تصاویر و جزئیات کامل
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <CtaBand site={site} />
    </>
  );
}
