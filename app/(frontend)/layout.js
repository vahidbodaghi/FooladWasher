import Footer from "@/components/frontend/footer/Footer";
import Header from "@/components/frontend/header/Header";
import FloatingCallButton  from "@/components/frontend/shared/FloatingCallButton";

export default function FrontendLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <FloatingCallButton/>
      <Footer />
    </>
  );
}