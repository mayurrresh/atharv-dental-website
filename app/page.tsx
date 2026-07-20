import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Doctors from "@/components/sections/Doctors";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Services />
      <Doctors />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
    </main>
  );
}