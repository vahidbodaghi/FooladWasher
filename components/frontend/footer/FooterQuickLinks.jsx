
import Link from "next/link";

const QUICK_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/products", label: "همه محصولات" },
  { href: "/blog", label: "مقالات آموزشی" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

const linkClass =
  "inline-block rounded py-1 text-sm text-primary-100 transition-colors hover:text-accent-400 focus-visible:outline-2 focus-visible:outline-accent-500";

export default function FooterQuickLinks() {
  return (
    <nav aria-labelledby="footer-quick">
      <h2
        id="footer-quick"
        className="mb-4 text-base font-bold text-white"
      >
        دسترسی سریع
      </h2>

      <ul>
        {QUICK_LINKS.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
