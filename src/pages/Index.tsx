import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import AIMatchmaker from "@/components/AIMatchmaker";
import Safety from "@/components/Safety";
import Gallery from "@/components/Gallery";
import SocialProof from "@/components/SocialProof";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import InvestorWelcomePopup from "@/components/InvestorWelcomePopup";

const LEAD_STORAGE_KEY = "approach_investor_lead_submitted";

const Index = () => {
  const [leadOpen, setLeadOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("investor") === "1" || params.get("investor") === "true") {
      setLeadOpen(true);
    }
  }, []);


  return (
    <div className="min-h-screen bg-background text-foreground">
      <InvestorWelcomePopup open={leadOpen} onOpenChange={setLeadOpen} />
      <Navbar onOpenInvestor={() => { window.location.href = "/investors?investor=1"; }} />
      <Hero />
      <Problem />
      <HowItWorks />
      <AIMatchmaker />
      <Safety />
      <Gallery />
      <SocialProof />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;

