
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/blog", label: "مقالات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

export default function MobileMenu({ open, pathname }) {
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="border-t border-primary-700 bg-primary-900 lg:hidden"
    >
      <nav aria-label="منوی موبایل" className="mx-auto max-w-7xl px-4 py-3">
        <ul className="flex flex-col">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-base ${
                  isActive(item.href)
                    ? "bg-primary-700 font-bold text-white"
                    : "text-primary-100 hover:bg-primary-700/60"
                }`}
              >
                {item.label}

                {isActive(item.href) && (
                  <span className="h-2 w-2 rounded-full bg-accent-500" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 border-t border-primary-700 pt-4 sm:hidden">
          <Link
            href="/login"
            className="flex h-11 items-center justify-center rounded-lg border border-primary-300/40 text-sm font-medium"
          >
            ورود / ثبت‌نام
          </Link>
        </div>
      </nav>
    </div>
  );
}
