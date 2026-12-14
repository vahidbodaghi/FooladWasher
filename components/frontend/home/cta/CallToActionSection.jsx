
import Link from "next/link";

export default function CallToActionSection() {
  return (
    <section className="bg-background px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
        <h2 className="text-2xl font-extrabold leading-relaxed sm:text-3xl lg:text-4xl">
          برای انتخاب قطعه مناسب نیاز به راهنمایی دارید؟
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-primary-100 sm:text-base">
          کارشناسان فولاد واشر آماده‌اند تا برای انتخاب واشر سازگار با مدل
          خودروی شما راهنمایی‌تان کنند.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="tel:+982100000000"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-accent-500 px-7 text-sm font-bold text-white transition-colors hover:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
          >
            تماس با کارشناسان
          </a>

          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 px-7 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            ارسال پیام
          </Link>
        </div>
      </div>
    </section>
  );
}
