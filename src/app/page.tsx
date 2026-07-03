import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Features } from "@/components/Features";
import { ProductExperience } from "@/components/ProductExperience";
import { Specs } from "@/components/Specs";
import { AppPreview } from "@/components/AppPreview";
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
        <Features />
        <ProductExperience />
        <Specs />
        <AppPreview />
        <LeadForm />
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
