
import Link from "next/link";

const CAR_BRANDS = [
  { href: "/products/chery", label: "واشر و قطعات خودرو چری" },
  { href: "/products/jac", label: "واشر و قطعات خودرو جک" },
  { href: "/products/mvm", label: "واشر و قطعات خودرو MVM" },
  { href: "/products/lifan", label: "واشر و قطعات خودرو لیفان" },
  { href: "/products/brilliance", label: "واشر و قطعات خودرو برلیانس" },
  { href: "/products/geely", label: "واشر و قطعات خودرو جیلی" },
];

const linkClass =
  "inline-block rounded py-1 text-sm text-primary-100 transition-colors hover:text-accent-400 focus-visible:outline-2 focus-visible:outline-accent-500";

export default function FooterBrands() {
  return (
    <nav aria-labelledby="footer-brands">
      <h2
        id="footer-brands"
        className="mb-4 text-base font-bold text-white"
      >
        قطعات به تفکیک خودرو
      </h2>

      <ul>
        {CAR_BRANDS.map((item) => (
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
