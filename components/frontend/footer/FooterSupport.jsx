import Link from "next/link";
import { FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa";

const SUPPORT_LINKS = [
  { href: "/faq", label: "سوالات متداول" },
  { href: "/shipping", label: "نحوه ارسال سفارش" },
  { href: "/returns", label: "رویه بازگشت کالا" },
  { href: "/terms", label: "قوانین و مقررات" },
  { href: "/privacy", label: "حریم خصوصی" },
];

const SOCIAL_LINKS = [
  {
    label: "اینستاگرام",
    href: "https://instagram.com/yourpage",
    icon: FaInstagram,
  },
  {
    label: "تلگرام",
    href: "https://t.me/yourchannel",
    icon: FaTelegram,
  },
  {
    label: "واتس‌اپ",
    href: "https://wa.me/982100000000",
    icon: FaWhatsapp,
  },
];

const linkClass =
  "inline-block rounded py-1 text-sm text-primary-100 transition-colors hover:text-accent-400 focus-visible:outline-2 focus-visible:outline-accent-500";

export default function FooterSupport() {
  return (
    <nav aria-labelledby="footer-support">
      <h2 id="footer-support" className="mb-4 text-base font-bold text-white">
        راهنمای مشتریان
      </h2>

      <ul>
        {SUPPORT_LINKS.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <h3 className="mb-2 mt-6 text-sm font-bold text-white">
        ما را دنبال کنید
      </h3>

      <ul className="flex flex-wrap gap-2">
        {SOCIAL_LINKS.map((social) => {
          const Icon = social.icon;

          return (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-primary-300/30 px-3 text-sm transition-colors hover:border-accent-500 hover:text-accent-400"
              >
                <Icon size={18} />
                <span>{social.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
