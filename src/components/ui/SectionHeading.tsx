import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  titleId?: string;
  description?: ReactNode;
  align?: "start" | "center";
  light?: boolean;
  className?: string;
}

/** عنوان بخش‌های داخلی با همان ریتم «خط کوتاه + برچسب + تیتر» صفحهٔ نخست */
export default function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  align = "start",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      <h2
        id={titleId}
        className={`mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35] ${light ? "text-shell" : ""}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-[15.5px] leading-8 ${light ? "text-sand-100/70" : "text-ink/75"}`}>{description}</p>
      ) : null}
    </div>
  );
}
