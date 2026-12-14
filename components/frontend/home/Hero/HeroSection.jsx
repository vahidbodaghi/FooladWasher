
import Link from "next/link";

const BRANDS = [
  { value: "chery", label: "چری" },
  { value: "jac", label: "جک" },
  { value: "mvm", label: "MVM" },
  { value: "lifan", label: "لیفان" },
  { value: "brilliance", label: "برلیانس" },
  { value: "geely", label: "جیلی" },
];

const CATEGORIES = [
  { value: "cylinder-head-gasket", label: "واشر سرسیلندر" },
  { value: "oil-pan-gasket", label: "واشر کارتل" },
  { value: "valve-cover-gasket", label: "واشر درب سوپاپ" },
  { value: "intake-exhaust-gasket", label: "واشر منیفولد" },
  { value: "gasket-set", label: "ست کامل واشر موتور" },
];

const TRUST_POINTS = [
  "ضمانت اصالت کالا",
  "ارسال به سراسر ایران",
  "مشاوره‌ی انتخاب قطعه",
];

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function WasherArt() {
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-24 -start-32 h-[300px] w-[300px] opacity-40 sm:-bottom-32 sm:-start-40 sm:h-[420px] sm:w-[420px] lg:-bottom-20 lg:start-auto lg:-end-24 lg:h-[640px] lg:w-[640px] lg:opacity-100"
    >
      <circle cx="300" cy="300" r="270" fill="none" stroke="#162b47" strokeWidth="2" />
      <circle cx="300" cy="300" r="210" fill="none" stroke="#1f3a5f" strokeWidth="64" />
      <path
        d="M300 90 A210 210 0 0 1 510 300"
        fill="none"
        stroke="#f26b21"
        strokeWidth="64"
      />
      <circle cx="300" cy="300" r="110" fill="none" stroke="#162b47" strokeWidth="2" />
      <circle cx="300" cy="300" r="70" fill="#0d1c30" />

      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx={300 + 210 * Math.cos((deg * Math.PI) / 180)}
          cy={300 + 210 * Math.sin((deg * Math.PI) / 180)}
          r="7"
          fill="#12243d"
        />
      ))}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-primary-900 text-white"
    >
      <WasherArt />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-28">

        <div className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-right">

          <h1
            id="hero-title"
            className="text-2xl font-extrabold leading-[1.7] sm:text-3xl sm:leading-[1.5] md:text-4xl lg:text-5xl lg:leading-[1.45]"
          >
            واشر مناسب خودروی چینی‌ات را دقیق پیدا کن
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-primary-100 sm:mt-5 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
            فروشگاه تخصصی واشر و لوازم یدکی چری، جک، MVM، لیفان و برلیانس.
            برند خودرو و نوع قطعه را انتخاب کن تا مستقیم به محصولات سازگار برسی.
          </p>

          {/* فرم جستجو */}
          <form
            action="/products"
            method="get"
            role="search"
            aria-label="جستجوی قطعه بر اساس خودرو"
            className="mx-auto mt-6 w-full rounded-2xl bg-surface p-3 text-foreground shadow-xl shadow-black/25 sm:mt-8 sm:p-5 lg:mx-0"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">

              <div className="min-w-0 text-right">
                <label
                  htmlFor="hero-brand"
                  className="mb-1.5 block text-sm font-medium text-muted"
                >
                  برند خودرو
                </label>

                <select
                  id="hero-brand"
                  name="brand"
                  defaultValue=""
                  className="h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent-500"
                >
                  <option value="">همه برندها</option>

                  {BRANDS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0 text-right">
                <label
                  htmlFor="hero-category"
                  className="mb-1.5 block text-sm font-medium text-muted"
                >
                  نوع قطعه
                </label>

                <select
                  id="hero-category"
                  name="category"
                  defaultValue=""
                  className="h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent-500"
                >
                  <option value="">همه قطعات</option>

                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="h-12 w-full self-end rounded-lg bg-accent-500 px-5 text-sm font-bold text-white transition-colors hover:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 sm:col-span-2 lg:col-span-1 lg:w-auto lg:min-w-32"
              >
                جستجوی قطعه
              </button>

            </div>
          </form>

          {/* لینک‌ها و مزایا */}
          <div className="mt-5 flex flex-col items-center gap-4 sm:mt-6 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">

            <Link
              href="/products"
              className="text-sm font-medium text-white underline decoration-accent-500 decoration-2 underline-offset-8 hover:text-accent-400 focus-visible:outline-2 focus-visible:outline-accent-500"
            >
              مشاهده همه محصولات
            </Link>

            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-3 text-xs text-primary-100 sm:gap-x-5 sm:text-sm lg:justify-start">
              {TRUST_POINTS.map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span className="shrink-0 text-accent-400">
                    <CheckIcon />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
}
