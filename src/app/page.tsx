import { AxisNav } from "@/components/AxisNav";
import { Hero } from "@/components/Hero";
import { NeedsSelector } from "@/components/NeedsSelector";
import { Manifesto } from "@/components/Manifesto";
import { FunctionalBodyMap } from "@/components/FunctionalBodyMap";
import { HipPortal } from "@/components/HipPortal";
import { GeneralOrtho } from "@/components/GeneralOrtho";
import { AssessmentLab } from "@/components/AssessmentLab";
import { TreatmentClinicalSurgical } from "@/components/TreatmentClinicalSurgical";
import { Recovery } from "@/components/Recovery";
import { SecondOpinion } from "@/components/SecondOpinion";
import { AboutDoctor } from "@/components/AboutDoctor";
import { ClinicSantaMaria } from "@/components/ClinicSantaMaria";
import { ProceduresOffice } from "@/components/ProceduresOffice";
import { Insurance } from "@/components/Insurance";
import { PrepareChecklist } from "@/components/PrepareChecklist";
import { Testimonials } from "@/components/Testimonials";
import { BookingOptions } from "@/components/BookingOptions";
import { Location } from "@/components/Location";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col pb-16 lg:pb-0">
      <AxisNav />
      <main id="conteudo-principal" className="flex flex-1 flex-col">
        <Hero />
        <NeedsSelector />
        <Manifesto />
        <FunctionalBodyMap />
        <HipPortal />
        <GeneralOrtho />
        <AssessmentLab />
        <TreatmentClinicalSurgical />
        <Recovery />
        <SecondOpinion />
        <AboutDoctor />
        <ClinicSantaMaria />
        <ProceduresOffice />
        <Insurance />
        <PrepareChecklist />
        <Testimonials />
        <BookingOptions />
        <Location />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
