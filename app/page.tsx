import { FacetMenu } from "@/components/layout/FacetMenu";
import { MobileBar } from "@/components/layout/MobileBar";
import { Footer } from "@/components/layout/Footer";
import { PrismaHero } from "@/components/sections/PrismaHero";
import { Manifesto } from "@/components/sections/Manifesto";
import { ReasonSelector } from "@/components/sections/ReasonSelector";
import { EvaluationPrism } from "@/components/sections/EvaluationPrism";
import { AboutDoctor } from "@/components/sections/AboutDoctor";
import { EndocrinologyAreas } from "@/components/sections/EndocrinologyAreas";
import { FivePerspectives } from "@/components/sections/FivePerspectives";
import { ExamsContext } from "@/components/sections/ExamsContext";
import { WeightHealth } from "@/components/sections/WeightHealth";
import { FirstConsult } from "@/components/sections/FirstConsult";
import { EducationalContent } from "@/components/sections/EducationalContent";
import { SocialSection } from "@/components/sections/SocialSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <FacetMenu />
      <main id="main-content" className="lg:pl-16">
        <PrismaHero />
        <Manifesto />
        <ReasonSelector />
        <EvaluationPrism />
        <AboutDoctor />
        <EndocrinologyAreas />
        <FivePerspectives />
        <ExamsContext />
        <WeightHealth />
        <FirstConsult />
        <EducationalContent />
        <SocialSection />
        <Testimonials />
        <Location />
        <FAQSection />
        <ContactForm />
        <FinalCTA />
      </main>
      <div className="lg:pl-16">
        <Footer />
      </div>
      <MobileBar />
    </>
  );
}
