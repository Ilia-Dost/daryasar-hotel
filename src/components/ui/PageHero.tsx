import type { ReactNode } from "react";
import Image from "next/image";
import TideMark from "@/components/ui/TideMark";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  /** تصویر هیروی هر صفحه، عنصر LCP است و با preload بارگذاری می‌شود */
  preload?: boolean;
  children?: ReactNode;
}

/** هیروی صفحات داخلی: نواری کوتاه‌تر از هیروی صفحهٔ نخست با همان زبان بصری */
export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  preload = true,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-sea-950 text-shell">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload={preload}
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,38,52,0.96)_0%,rgba(11,38,52,0.72)_55%,rgba(11,38,52,0.45)_100%)]"
        aria-hidden="true"
      />
      <TideMark
        className="pointer-events-none absolute -top-10 -left-10 h-64 w-64 text-sand-200/[0.06] sm:-left-6 sm:h-80 sm:w-80"
      />

      <div className="container-page relative pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 text-[2rem] leading-[1.35] font-extrabold text-shell sm:text-[2.75rem] lg:text-[3.25rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-[15.5px] leading-9 text-sand-100/80 sm:text-base">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
