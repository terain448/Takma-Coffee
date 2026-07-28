import { useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Signature from "./sections/Signature";
import Menu from "./sections/Menu";
import WhyUs from "./sections/WhyUs";
import Gallery from "./sections/Gallery";
import Reviews from "./sections/Reviews";
import FAQ from "./sections/FAQ";
import Reservation from "./sections/Reservation";
import Contact from "./sections/Contact";

function App() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Signature />
        <Menu />
        <WhyUs />
        <Gallery />
        <Reviews />
        <FAQ />
        <Reservation />
        <Contact />
      </main>

      <ScrollToTop />

      <Footer />
    </>
  );
}

export default App;