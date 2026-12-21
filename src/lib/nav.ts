export interface NavItem {
  href: string;
  label: string;
}

export const mainNav: NavItem[] = [
  { href: "/", label: "خانه" },
  { href: "/rooms", label: "اتاق‌ها" },
  { href: "/facilities", label: "امکانات" },
  { href: "/gallery", label: "گالری" },
  { href: "/about", label: "دربارهٔ ما" },
  { href: "/contact", label: "تماس و رزرو" },
];

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
