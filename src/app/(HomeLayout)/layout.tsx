
import Footer from "@/components/Shared/Footer";
import Navbar from "@/components/Shared/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import { ReactLenis } from 'lenis/react';

const layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div>
      <ReactLenis root>
        <ScrollToTop />
        <main className="min-h-screen pb-[55px] md:pb-0">
          <Navbar />
          {children}
          <Footer />
        </main>
      </ReactLenis>
    </div>
  );
};

export default layout;
