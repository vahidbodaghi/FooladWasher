
import Link from "next/link";

const PRODUCTS = [
  {
    id: 1,
    name: "واشر سرسیلندر چری تیگو ۵",
    brand: "چری",
    price: 1850000,
    oldPrice: 2100000,
    slug: "chery-tiggo-5-head-gasket",
  },
  {
    id: 2,
    name: "واشر درب سوپاپ جک S5",
    brand: "جک",
    price: 950000,
    oldPrice: null,
    slug: "jac-s5-valve-cover-gasket",
  },
  {
    id: 3,
    name: "واشر سرسیلندر MVM X33",
    brand: "MVM",
    price: 1450000,
    oldPrice: 1650000,
    slug: "mvm-x33-head-gasket",
  },
  {
    id: 4,
    name: "ست کامل واشر موتور لیفان X60",
    brand: "لیفان",
    price: 3200000,
    oldPrice: null,
    slug: "lifan-x60-engine-gasket-set",
  },
];

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

export default function BestSellingSection() {
  return (
    <section
      aria-labelledby="best-selling-title"
      className="bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-right">
            <h2
              id="best-selling-title"
              className="text-2xl font-extrabold text-foreground sm:text-3xl"
            >
              محصولات پرفروش
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              محبوب‌ترین قطعات در فروشگاه فولاد واشر
            </p>
          </div>

          <Link
            href="/products"
            className="rounded-lg border border-primary-500 px-5 py-2.5 text-sm font-bold text-primary-500 transition-colors hover:bg-primary-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
          >
            مشاهده همه محصولات
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link
                href={`/products/${product.slug}`}
                className="block focus-visible:outline-2 focus-visible:outline-accent-500"
              >
                <div className="flex h-48 items-center justify-center bg-primary-50">
                  <span className="text-sm font-medium text-primary-300">
                    تصویر محصول
                  </span>
                </div>

                <div className="p-5">
                  <span className="text-xs font-medium text-accent-500">
                    {product.brand}
                  </span>

                  <h3 className="mt-2 min-h-12 text-base font-bold leading-7 text-foreground">
                    {product.name}
                  </h3>
                </div>
              </Link>

              <div className="px-5 pb-5">
                {product.oldPrice && (
                  <p className="text-xs text-muted line-through">
                    {formatPrice(product.oldPrice)}
                  </p>
                )}

                <p className="mt-1 text-base font-extrabold text-primary-900">
                  {formatPrice(product.price)}
                </p>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-4 flex h-11 items-center justify-center rounded-lg bg-accent-500 text-sm font-bold text-white transition-colors hover:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  مشاهده محصول
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
