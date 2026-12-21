/** درج امن JSON-LD در صفحه (فرار دادن < برای جلوگیری از بسته‌شدن زودهنگام اسکریپت) */
export default function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
