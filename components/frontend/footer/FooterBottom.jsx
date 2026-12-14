
export default function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div className="border-t border-primary-700 bg-primary-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-300 sm:flex-row lg:px-8">
        <p>
          © {year} فولاد واشر. تمامی حقوق این وب‌سایت محفوظ است.
        </p>

        <p>
          فروش آنلاین واشر و لوازم یدکی خودروهای چینی
        </p>
      </div>
    </div>
  );
}
