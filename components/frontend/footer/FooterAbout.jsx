
const SITE = {
  name: "فولاد واشر",
  phone: "+982100000000",
  phoneDisplay: "۰۲۱-۰۰۰۰۰۰۰۰",
  email: "info@fouladwasher.ir",
  street: "خیابان نمونه، پلاک ۱۲",
  city: "تهران",
  hours: "شنبه تا پنجشنبه، ۹ تا ۱۸",
};

export default function FooterAbout() {
  return (
    <section aria-labelledby="footer-about">
      <h2
        id="footer-about"
        className="mb-4 text-xl font-extrabold text-white"
      >
        {SITE.name}
      </h2>

      <p className="text-sm leading-7">
        فولاد واشر، فروشگاه تخصصی واشر و لوازم یدکی خودروهای چینی.
        قطعات چری، جک، MVM، لیفان و برلیانس را با گارانتی اصالت
        و ارسال به سراسر ایران تهیه کنید.
      </p>

      <address className="mt-5 space-y-2 text-sm not-italic">
        <p>
          {SITE.street}، {SITE.city}
        </p>

        <p>
          <span className="text-primary-300">تلفن: </span>
          <a
            href={`tel:${SITE.phone}`}
            dir="ltr"
            className="hover:text-accent-400"
          >
            {SITE.phoneDisplay}
          </a>
        </p>

        <p>
          <span className="text-primary-300">ایمیل: </span>
          <a
            href={`mailto:${SITE.email}`}
            className="hover:text-accent-400"
          >
            {SITE.email}
          </a>
        </p>

        <p>
          <span className="text-primary-300">ساعت کاری: </span>
          {SITE.hours}
        </p>
      </address>
    </section>
  );
}
