import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { LuxurySection } from "@/components/LuxurySection";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { ServiceAreas } from "@/components/ServiceAreas";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <LuxurySection />
        <About />
        <Testimonials />
        <CTA />
        <FAQ />
        <ServiceAreas />
      </main>
      <Footer />
    </>
  );
}
