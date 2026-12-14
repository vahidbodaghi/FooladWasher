
import Link from "next/link";

const BRANDS = [
  {
    name: "چری",
    slug: "chery",
    description: "قطعات و واشر خودروهای چری",
  },
  {
    name: "جک",
    slug: "jac",
    description: "قطعات و واشر خودروهای جک",
  },
  {
    name: "MVM",
    slug: "mvm",
    description: "قطعات و واشر خودروهای MVM",
  },
  {
    name: "لیفان",
    slug: "lifan",
    description: "قطعات و واشر خودروهای لیفان",
  },
  {
    name: "برلیانس",
    slug: "brilliance",
    description: "قطعات و واشر خودروهای برلیانس",
  },
  {
    name: "جیلی",
    slug: "geely",
    description: "قطعات و واشر خودروهای جیلی",
  },
];

export default function BrandsSection() {
  return (
    <section
      aria-labelledby="brands-title"
      className="bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2
            id="brands-title"
            className="text-2xl font-extrabold text-foreground sm:text-3xl"
          >
            محصولات بر اساس برند خودرو
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            برند خودروی خود را انتخاب کنید تا قطعات سازگار را مشاهده کنید.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/products?brand=${brand.slug}`}
              className="group flex min-h-36 flex-col items-center justify-center rounded-2xl border border-border bg-background p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary-500 hover:bg-primary-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
            >
              <span className="text-xl font-extrabold text-primary-900 transition-colors group-hover:text-accent-500">
                {brand.name}
              </span>

              <span className="mt-3 text-xs leading-6 text-muted">
                {brand.description}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
