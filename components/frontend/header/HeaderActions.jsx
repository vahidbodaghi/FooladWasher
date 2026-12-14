
import Link from "next/link";
import CartIcon from "./CartIcon";

export default function HeaderActions({ cartCount = 0 }) {
  return (
    <div className="ms-auto flex items-center gap-2 lg:ms-0">
      <Link
        href="/cart"
        className="relative flex h-11 w-11 items-center justify-center rounded-lg text-primary-100 transition-colors hover:bg-primary-700 hover:text-white focus-visible:outline-2 focus-visible:outline-accent-500"
        aria-label={`سبد خرید، ${cartCount} کالا`}
      >
        <CartIcon />

        {cartCount > 0 && (
          <span className="absolute -top-0.5 -inset-e-0.5  flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-bold text-white">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </Link>

      <Link
        href="/login"
        className="hidden h-11 items-center rounded-lg border border-primary-300/40 px-4 text-sm font-medium text-white transition-colors hover:border-primary-300 hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-accent-500 sm:inline-flex"
      >
        ورود / ثبت‌نام
      </Link>
    </div>
  );
}
