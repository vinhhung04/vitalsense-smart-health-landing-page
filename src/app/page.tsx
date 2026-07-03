import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { BentoGrid } from "@/components/BentoGrid";
import { InteractiveDashboard } from "@/components/InteractiveDashboard";
import { Features } from "@/components/Features";
import { ProductExperience } from "@/components/ProductExperience";
import { Specs } from "@/components/Specs";
import { AppPreview } from "@/components/AppPreview";
import { EngineeringProof } from "@/components/EngineeringProof";
import { LeadForm } from "@/components/LeadForm";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header />
      <main id="content">
        <Hero />
        <Stats />
        <BentoGrid />
        <InteractiveDashboard />
        <Features />
        <ProductExperience />
        <Specs />
        <AppPreview />
        <EngineeringProof />
        <LeadForm />
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
