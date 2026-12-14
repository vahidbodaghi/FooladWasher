
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/blog", label: "مقالات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

export default function Navigation({ pathname }) {
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <nav aria-label="منوی اصلی" className="hidden flex-1 lg:block">
      <ul className="ms-6 flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-accent-500 ${
                isActive(item.href) ? "text-white" : "text-primary-100"
              }`}
            >
              {item.label}

              {isActive(item.href) && (
                <span className="absolute inset-x-3 -bottom-3.25 h-0.5 bg-accent-500" />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
