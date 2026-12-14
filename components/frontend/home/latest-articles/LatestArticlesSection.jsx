
import Link from "next/link";

const ARTICLES = [
  {
    id: 1,
    title: "واشر سرسیلندر چیست و چه وظیفه‌ای در موتور دارد؟",
    excerpt:
      "با عملکرد واشر سرسیلندر، اهمیت آن در موتور و نقش آن در جلوگیری از نشت روغن و آب آشنا شوید.",
    slug: "what-is-cylinder-head-gasket",
    date: "۱۴۰۵/۰۹/۲۰",
    category: "آموزش قطعات",
  },
  {
    id: 2,
    title: "علائم سوختن واشر سرسیلندر چیست؟",
    excerpt:
      "نشانه‌های خرابی واشر سرسیلندر را بشناسید و با تشخیص به‌موقع از آسیب بیشتر به موتور جلوگیری کنید.",
    slug: "blown-head-gasket-symptoms",
    date: "۱۴۰۵/۰۹/۱۵",
    category: "راهنمای فنی",
  },
  {
    id: 3,
    title: "چگونه واشر مناسب خودروی چینی خود را انتخاب کنیم؟",
    excerpt:
      "نکات مهم برای انتخاب واشر سازگار با مدل خودرو، نوع موتور و مشخصات فنی قطعه.",
    slug: "how-to-choose-car-gasket",
    date: "۱۴۰۵/۰۹/۱۰",
    category: "راهنمای خرید",
  },
];

export default function LatestArticlesSection() {
  return (
    <section
      aria-labelledby="latest-articles-title"
      className="bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-right">
            <h2
              id="latest-articles-title"
              className="text-2xl font-extrabold text-foreground sm:text-3xl"
            >
              آخرین مقالات
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              مطالب آموزشی و راهنمای انتخاب قطعات خودرو
            </p>
          </div>

          <Link
            href="/blog"
            className="rounded-lg border border-primary-500 px-5 py-2.5 text-sm font-bold text-primary-500 transition-colors hover:bg-primary-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
          >
            مشاهده همه مقالات
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link
                href={`/articles/${article.slug}`}
                className="block focus-visible:outline-2 focus-visible:outline-accent-500"
              >
                <div className="flex h-48 items-center justify-center bg-primary-50">
                  <span className="text-sm text-primary-300">
                    تصویر مقاله
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 text-xs text-muted">
                    <span className="font-medium text-accent-500">
                      {article.category}
                    </span>
                    <time>{article.date}</time>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-8 text-foreground">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {article.excerpt}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-500">
                    مطالعه مقاله
                    <span aria-hidden="true">←</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
