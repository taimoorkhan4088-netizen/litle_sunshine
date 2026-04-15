import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import OfferSection from "@/components/OfferSection";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      {loaded && (
        <main className="overflow-x-hidden">
          <Navbar />
          <Hero />
          <ProblemSection />
          <SolutionSection />
          <ServicesSection />
          <TestimonialsSection />
          <WhyChooseUs />
          <OfferSection />
          <CTASection />
          <FAQSection />
          <FinalCTA />
          <Footer />
          <BackToTop />
        </main>
      )}
    </>
  );
};

export default Index;
