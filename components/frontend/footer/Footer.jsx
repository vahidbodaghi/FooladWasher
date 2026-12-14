
import FooterAbout from "./FooterAbout";
import FooterBrands from "./FooterBrands";
import FooterQuickLinks from "./FooterQuickLinks";
import FooterSupport from "./FooterSupport";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <FooterAbout />
        <FooterBrands />
        <FooterQuickLinks />
        <FooterSupport />
      </div>

      <FooterBottom />
    </footer>
  );
}
