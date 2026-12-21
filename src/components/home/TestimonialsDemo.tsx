import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

/**
 * روایت‌های نمونه: متن‌ها ساختگی‌اند و صریحاً با برچسب «نمونه» نمایش داده می‌شوند.
 * هیچ امتیاز یا ستاره‌ای ساخته نمی‌شود و در Schema.org به‌عنوان Review ثبت نمی‌شوند.
 */
export default function TestimonialsDemo({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="mt-24 bg-sand-50 py-20 sm:mt-28 sm:py-24" aria-labelledby="testimonials-title">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">روایت‌های نمونه</p>
          <h2 id="testimonials-title" className="mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
            حال‌وهوای اقامت، از زبان نمونه‌ها
          </h2>
          <p className="mt-4 text-sm leading-8 text-mist">
            این روایت‌ها برای نمایش دمو نوشته شده‌اند و نظر واقعی مهمانان نیستند. پس از راه‌اندازی واقعی
            هتل، جای آن‌ها را نظرهای تأییدشدهٔ مهمانان می‌گیرد.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={`${testimonial.author}-${testimonial.quote.slice(0, 12)}`}
              className="flex h-full flex-col justify-between rounded-3xl border border-sea-900/10 bg-shell p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Quote className="h-7 w-7 -scale-x-100 text-brass-500" aria-hidden="true" />
                  <span className="rounded-full border border-brass-500/50 px-2.5 py-0.5 text-[10.5px] font-medium text-brass-700">
                    روایت نمونه
                  </span>
                </div>
                <blockquote className="mt-5 text-[15.5px] leading-9 text-ink/85">
                  «{testimonial.quote}»
                </blockquote>
              </div>
              <figcaption className="mt-7 border-t border-sea-900/10 pt-5">
                <span className="block text-sm font-bold text-sea-900">{testimonial.author}</span>
                <span className="mt-1 block text-xs text-mist">
                  {[testimonial.city, testimonial.trip].filter(Boolean).join(" · ")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
