import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import WebinarBenefits from "./components/WebniarSection";
import Navbar from "./components/Navbar";
import RegisterSection from "./components/RegisterSection";
import SuccessfulLiveEvents from "./components/LiveEventSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WebinarBenefits />
      <FeaturesSection />
      <AboutSection />
      <WhyChooseUsSection />
      <SuccessfulLiveEvents />
      <TestimonialsSection />
      <RegisterSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
