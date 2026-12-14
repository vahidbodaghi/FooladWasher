
const FEATURES = [
  {
    id: 1,
    title: "ضمانت اصالت کالا",
    description:
      "تمامی محصولات با تضمین اصالت و کیفیت عرضه می‌شوند.",
    icon: "✓",
  },
  {
    id: 2,
    title: "ارسال به سراسر ایران",
    description:
      "سفارش‌های شما با بسته‌بندی مناسب به تمام نقاط ایران ارسال می‌شوند.",
    icon: "↗",
  },
  {
    id: 3,
    title: "مشاوره تخصصی",
    description:
      "برای انتخاب واشر متناسب با مدل خودرو از راهنمایی کارشناسان استفاده کنید.",
    icon: "◎",
  },
  {
    id: 4,
    title: "پشتیبانی مشتریان",
    description:
      "برای پیگیری سفارش و دریافت راهنمایی در کنار شما هستیم.",
    icon: "♧",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2
            id="why-choose-us-title"
            className="text-2xl font-extrabold text-foreground sm:text-3xl"
          >
            چرا فولاد واشر؟
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            تلاش می‌کنیم تجربه‌ای مطمئن و آسان برای خرید قطعات خودرو فراهم کنیم.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="rounded-2xl border border-border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-md"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-2xl font-bold text-primary-700">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-base font-extrabold text-foreground">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
