
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
      aria-label="فولاد واشر، صفحه اصلی"
    >
      <img src="/file_000000004c3081f489a22a224a942a92.png" alt="" className="h-12 w-12 object-contain"/>

      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold text-white">
          فولاد واشر
        </span>
        <span className="mt-1.5 text-[11px] text-primary-300">
          لوازم واشر خودروهای چینی
        </span>
      </span>
    </Link>
  );
}
