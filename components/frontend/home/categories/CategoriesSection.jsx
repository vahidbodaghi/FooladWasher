
import Link from "next/link";

const CATEGORIES = [
  {
    title: "واشر سرسیلندر",
    description: "انواع واشر سرسیلندر خودروهای چینی",
    href: "/products?category=cylinder-head-gasket",
  },
  {
    title: "واشر کارتل",
    description: "واشر کارتل مناسب خودروهای چینی",
    href: "/products?category=oil-pan-gasket",
  },
  {
    title: "واشر درب سوپاپ",
    description: "انواع واشر درب سوپاپ",
    href: "/products?category=valve-cover-gasket",
  },
  {
    title: "واشر منیفولد",
    description: "واشر منیفولد هوا و دود",
    href: "/products?category=intake-exhaust-gasket",
  },
  {
    title: "ست کامل واشر موتور",
    description: "مجموعه کامل واشرهای موردنیاز موتور",
    href: "/products?category=gasket-set",
  },
];

export default function CategoriesSection() {
  return (
    <section
      aria-labelledby="categories-title"
      className="bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2
            id="categories-title"
            className="text-2xl font-extrabold text-foreground sm:text-3xl"
          >
            دسته‌بندی محصولات
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            قطعه موردنظر خود را از میان دسته‌بندی‌های محصولات انتخاب کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
            >
              <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-accent-500">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {category.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-500">
                مشاهده محصولات
                <span aria-hidden="true">←</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
