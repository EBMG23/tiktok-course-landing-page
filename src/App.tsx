import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Differentiator from "@/components/Differentiator";
import Curriculum from "@/components/Curriculum";
import Deliverables from "@/components/Deliverables";
import LeadMagnet from "@/components/LeadMagnet";
import Offer from "@/components/Offer";
import Footer from "@/components/Footer";
import WhatsAppDock from "@/components/WhatsAppDock";

export default function App() {
  return (
    <div className="min-h-screen bg-[#06060A] font-sans text-white">
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080E]"
      >
        Saltar al contenido
      </a>

      <Header />

      <main>
        <Hero />
        <Differentiator />
        <Curriculum />
        <Deliverables />
        <LeadMagnet />
        <Offer />
      </main>

      <Footer />
      <WhatsAppDock />
    </div>
  );
}
