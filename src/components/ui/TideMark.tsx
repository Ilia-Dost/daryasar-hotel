// نشان «خط جزر و مد» دریاسَر — امضای بصری ثابت در سربرگ، پابرگ و بخش‌ها
export default function TideMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <circle cx="33.5" cy="11" r="3.4" fill="currentColor" opacity="0.9" />
      <path
        d="M5 18.5c4.6-5.2 8.8-5.2 13.4 0s8.8 5.2 13.4 0 6.2-4.2 8.2-2.4"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <path
        d="M5 26.5c4.6-5.2 8.8-5.2 13.4 0s8.8 5.2 13.4 0 6.2-4.2 8.2-2.4"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M5 34.5c4.6-5.2 8.8-5.2 13.4 0"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="round"
        opacity="0.34"
      />
    </svg>
  );
}
