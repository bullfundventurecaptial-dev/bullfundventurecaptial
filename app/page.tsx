import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import InvestmentSectors from "@/components/InvestmentSectors";
import VentureCapital from "@/components/VentureCapital";
import CryptoInvestment from "@/components/CryptoInvestment";
import AIInvestment from "@/components/AIInvestment";
import GlobalPresence from "@/components/GlobalPresence";
import Portfolio from "@/components/Portfolio";
import MarketInsights from "@/components/MarketInsights";
import TeamLeadership from "@/components/TeamLeadership";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen selection:bg-gold/30 selection:text-white">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <StatsBar />
      
      {/* Decorative divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent my-12" />
      
      <InvestmentSectors />
      <VentureCapital />
      <CryptoInvestment />
      <AIInvestment />
      
      {/* Decorative divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/[0.15] to-transparent my-12" />
      
      <GlobalPresence />
      <Portfolio />
      <MarketInsights />
      <TeamLeadership />
      <ContactCTA />
      <Footer />
    </main>
  );
}
