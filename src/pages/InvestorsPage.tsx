import { motion, AnimatePresence } from "framer-motion";
import InvestorWelcomePopup from "@/components/InvestorWelcomePopup";
import {
  ShieldCheck,
  Hand,
  MapPin,
  Clock,
  Users,
  TrendingUp,
  Target,
  Sparkles,
  Lock,
  BadgeCheck,
  DollarSign,
  Globe,
  Calendar,
  Mail,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useState, useCallback } from "react";
import approachLogo from "@/assets/approach-logo.jpg";
import thankYouHashem from "@/assets/thank-you-hashem.png.asset.json";
import founderMessageVideo from "@/assets/founder-message-356-5.mp4.asset.json";
import ParallaxBand from "@/components/ParallaxBand";
import VideoIntroOverlay from "@/components/VideoIntroOverlay";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

const FOUNDER_SLIDES = [
  {
    title: "Serial Operator",
    body: "Asher Tucker is a serial entrepreneur with a proven track record of spotting untapped markets, scaling fast, and closing high-value exits.",
  },
  {
    title: "$100M Exit at 25",
    body: "Built an internet casino platform and affiliate marketing engine from scratch, scaling it to a $100M exit within 3.5 years.",
  },
  {
    title: "Living Art DVDs",
    body: "Founded a media brand for the plasma TV era. Landed national placement in every Bed Bath & Beyond and Target in the U.S., generating $10M+ in three years.",
  },
  {
    title: "Health Tech Exit",
    body: "Developed an at-home prescription drug detox kit, then sold the patent for $1M.",
  },
  {
    title: "Real Estate to Tel Aviv",
    body: "Years of commercial real estate investing, then relocated to Tel Aviv to build Approach at the source of the market it's designed to fix.",
  },
];

const CALENDLY_URL = "https://calendly.com/approach-info/30min";
const CONTACT_EMAIL = "info@approach.live";
const VIDEO_EMBED_URL =
  "https://player.vimeo.com/video/1206583166?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-block px-3 py-1 rounded-full border border-border/60 text-xs font-medium tracking-widest uppercase text-muted-foreground mb-6">
    {children}
  </div>
);

const InvestorsPage = () => {
  const autoplay = useRef(Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }));
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [founderOpen, setFounderOpen] = useState(false);
  const [founderIntroDone, setFounderIntroDone] = useState(false);
  const founderVideoRef = useRef<HTMLVideoElement>(null);

  const [easterEggVisible, setEasterEggVisible] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);

  const triggerEasterEgg = useCallback(() => {
    setEasterEggVisible(true);
    setTimeout(() => setEasterEggVisible(false), 3000);
  }, []);

  const videoRef = useRef<HTMLDivElement>(null);
  const videoFrameRef = useRef<HTMLIFrameElement>(null);




  return (
    <div className="min-h-screen bg-background text-foreground">
      <InvestorWelcomePopup open={leadOpen} onOpenChange={setLeadOpen} />
      {/* Minimal investor navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <a href="/investors" className="flex items-center gap-2 text-lg font-bold tracking-tighter">
            <img src={approachLogo} alt="Approach" className="w-12 h-12 rounded-xl" />
            Approach
            <span className="ml-2 text-xs font-medium text-muted-foreground border-l border-border/60 pl-2">
              Investors
            </span>
          </a>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFounderOpen(true)}
              className="text-sm text-foreground/90 hover:text-foreground transition-colors duration-300 mr-5"
            >
              Founder Message
            </button>
            <button
              onClick={() => setLeadOpen(true)}
              className="text-sm text-foreground/90 hover:text-foreground transition-colors duration-300"
            >
              Investor Access
            </button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="rounded-full px-5 border-border/60"
            >
              <a href="/Approach_pitch_deck.pdf" target="_blank" rel="noopener noreferrer" download>
                <Download className="w-4 h-4 mr-2" /> Pitch Deck
              </a>
            </Button>
            <Button
              size="sm"
              onClick={() => setCalendlyOpen(true)}
              className="rounded-full px-5 bg-primary hover:bg-primary/90 glow-blue"
            >
              Book a Call
            </Button>
          </div>
        </div>
      </nav>


      {/* HERO */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div {...fadeUp}>
            <img src={approachLogo} alt="Approach" className="w-32 h-32 mx-auto mb-8" />
            <Badge variant="outline" className="mb-6 border-primary/40 text-primary">
              Confidential Investor Overview
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] mb-6">
              A new interaction layer<br />
              <span className="text-gradient-blue-pink">for the real world.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Approach is the permission-based nightlife dating app. Offline-first, proximity-based, women-first
              turning real-world connection back
              on.
            </p>

            {/* Pitch video embed */}
            <div ref={videoRef} className="relative aspect-video max-w-3xl mx-auto mb-10 rounded-2xl overflow-hidden border border-border/60 glass">
              <iframe
                ref={videoFrameRef}
                src={VIDEO_EMBED_URL}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                title="Approach Demo Video"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="rounded-full px-8 py-6 text-base text-primary hover:text-primary hover:bg-primary/10"
              >
                <a href="/Approach_pitch_deck.pdf" target="_blank" rel="noopener noreferrer" download>
                  <Download className="w-4 h-4 mr-2" /> Download Pitch Deck
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOUNDER VIDEO (inline) */}
      <section id="founder-video" className="py-20 px-6 border-t border-border/40">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp}>
            <SectionLabel>Founder Message</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">
              A personal message from <span className="text-gradient-blue-pink">Asher Tucker</span>
            </h2>
            <div className="liquid-glass rounded-3xl p-3 sm:p-4">
              <div className="relative rounded-2xl overflow-hidden aspect-video">
                <video
                  src={founderMessageVideo.url}
                  className="w-full h-full object-contain rounded-2xl bg-black"
                  controls
                  playsInline
                  preload="metadata"
                  onEnded={() => {
                    document.getElementById("investor-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INVESTOR FORM (inline) */}
      <section id="investor-form" className="py-20 px-6 border-t border-border/40 bg-secondary/20">
        <div className="container mx-auto max-w-lg">
          <motion.div {...fadeUp} className="glass border border-border/50 rounded-3xl p-6 sm:p-8">
            <InvestorWelcomePopup inline />
          </motion.div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 px-6 border-t border-border/40">
        <div className="container mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Nightlife dating is broken.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              People are in the same room and still can't connect.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {[
              "Approaching strangers feels socially risky",
              "Women lack control over interactions",
              "Men fear rejection or misreading signals",
              "Dating apps distract from real-life connection",
            ].map((text, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <Card className="p-6 h-full bg-card/60 border-border/40">
                  <p className="text-sm text-foreground/90 leading-relaxed">{text}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center py-12 border-y border-border/40">
            <div className="text-6xl md:text-8xl font-bold text-gradient-blue-pink mb-3">40–45%</div>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              of young men have never approached a woman in person.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PARALLAX BAND */}
      <ParallaxBand image={gallery1} alt="Couple at rooftop bar at sunset">
        <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-tight">
          The rooms are already full.<br />
          <span className="text-gradient-blue-pink">The connections aren't.</span>
        </p>
      </ParallaxBand>

      {/* INSIGHT */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="container mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Insight</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              There is no<br /><span className="italic font-serif">"permission protocol."</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              People don't lack desire, they lack clarity.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Ambiguous", desc: "Eye contact and body language are misread." },
              { title: "Confusing", desc: "Loud environments amplify uncertainty." },
              { title: "Paralyzing", desc: "Fear plus uncertainty kills interaction." },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                <Card className="p-8 h-full glass text-center">
                  <div className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
                    {item.title}
                  </div>
                  <p className="text-foreground/80">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>The Solution</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Signal. Allow. Approach.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A nightlife app that only works when people are physically present.
              Real-world interaction, digitally supported.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Hand,
                title: "Signal",
                desc: "She sends a discreet emoji signal to nearby men within ~500 ft. No profile visibility yet.",
                accent: "hsl(var(--approach-blue))",
              },
              {
                icon: ShieldCheck,
                title: "Allow",
                desc: "She explicitly approves. His profile unlocks temporarily. Full control, full consent.",
                accent: "hsl(var(--allow-pink))",
              },
              {
                icon: MapPin,
                title: "Approach",
                desc: "A 5-minute GPS-assisted window opens. He walks over. Real meeting, not endless chat.",
                accent: "hsl(var(--premium-gold))",
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.12 }}>
                  <Card className="p-8 h-full bg-card/60 border-border/40 hover:border-primary/40 transition-all">
                    <div className="mb-6">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `${step.accent}20`, border: `1px solid ${step.accent}40` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: step.accent }} />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 tracking-tight">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp} className="flex justify-center gap-8 mt-12">
            {["Safe", "Clear", "Time-bound"].map((tag) => (
              <div key={tag} className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                {tag}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PARALLAX BAND */}
      <ParallaxBand image={gallery3} alt="Couple laughing at a lounge">
        <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-tight">
          A signal she chose to send.<br />
          <span className="text-gradient-blue-pink">A moment he was invited into.</span>
        </p>
      </ParallaxBand>


      {/* WOMEN-FIRST + SAFETY */}
      <section className="py-24 px-6 bg-gradient-to-b from-background via-[hsl(var(--allow-pink))]/5 to-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Women-First Design</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Built for safety<br />and control.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp} className="space-y-6">
              {[
                { icon: BadgeCheck, title: "Women always free", desc: "Zero cost. Zero friction. Zero excuses." },
                { icon: Hand, title: "Women initiate first", desc: "No cold approaches. No unwanted attention." },
                { icon: Lock, title: "Profiles hidden until permission", desc: "Anonymity by default. Consent by design." },
                { icon: ShieldCheck, title: "Mandatory live selfie verification", desc: "Face matching plus optional ID verification for men." },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[hsl(var(--allow-pink))]/10 border border-[hsl(var(--allow-pink))]/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[hsl(var(--allow-pink))]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
              <Card className="p-8 glass">
                <div className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">
                  Impact
                </div>
                <div className="space-y-4">
                  {["Trust", "Comfort", "Participation"].map((word) => (
                    <div key={word} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[hsl(var(--allow-pink))]" />
                      <span className="text-2xl font-bold tracking-tight">{word}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-border/40 text-sm text-muted-foreground">
                  Matching logic filters by age, intent, and preferences, gated by proximity, timing, and permission.
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY NOW / MARKET */}
      <section className="py-24 px-6 border-t border-border/40">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Why Nightlife First</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              The perfect environment<br />for adoption.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We amplify nightlife, we don't replace it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: Users, title: "High User Density" },
              { icon: Clock, title: "Long Dwell Time" },
              { icon: Sparkles, title: "Open Social Mindset" },
              { icon: DollarSign, title: "High Willingness to Pay" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                  <Card className="p-6 h-full bg-card/60 border-border/40 text-center">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                    <p className="font-semibold text-sm">{item.title}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp} className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-gradient-blue-pink mb-2">20–30%</div>
              <p className="text-sm text-muted-foreground">of nightlife-goers initiate most interactions today</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-gradient-blue-pink mb-2">$8B+</div>
              <p className="text-sm text-muted-foreground">global dating app market, still dominated by swipe fatigue</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">[TODO: verify with your latest market data]</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-gradient-blue-pink mb-2">Post-swipe</div>
              <p className="text-sm text-muted-foreground">cultural shift: users are craving real, in-person connection</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PARALLAX BAND */}
      <ParallaxBand image={gallery2} alt="Candlelit café date">
        <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-tight">
          Not another swipe.<br />
          <span className="text-gradient-blue-pink">A real hello.</span>
        </p>
      </ParallaxBand>



      {/* BUSINESS MODEL */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Business Model</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Free to connect.<br />Boost to stand out.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Approach is free for everyone. Buy boosts to get seen in the moment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-8 bg-card/60 border-border/40">
              <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
                30-Minute Boost
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold">$6</span>
              </div>
              <p className="text-sm text-muted-foreground">Perfect for a quick session to command attention in high-density areas.</p>
            </Card>

            <Card className="p-8 bg-primary/5 border-primary/30 glow-blue">
              <div className="text-xs font-semibold tracking-widest uppercase text-primary mb-4">
                1-Hour Boost
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold">$10</span>
              </div>
              <p className="text-sm text-muted-foreground">Keep the momentum going and stay at the top of the radar during your night out.</p>
            </Card>

            <Card className="p-8 bg-card/60 border-border/40">
              <div className="text-xs font-semibold tracking-widest uppercase text-[hsl(var(--premium-gold))] mb-4">
                90-Minute Boost
              </div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold">$14</span>
              </div>
              <p className="text-sm text-muted-foreground">Maximum visibility for the whole evening. Own the room from start to finish.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* GO TO MARKET */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Go-to-Market</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Cities are won,<br />not launched.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              30-day influencer activations, street-by-street density before expansion, real-time hot-zone feedback loops.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: "Focus", desc: "Specific nightlife streets, not entire cities." },
              { icon: Users, title: "Density", desc: "Build critical mass before expansion." },
              { icon: TrendingUp, title: "Feedback loop", desc: "Real-time 'hot zones' surface where users are active." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                  <Card className="p-8 h-full bg-card/60 border-border/40">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARALLAX BAND */}
      <ParallaxBand image={gallery4} alt="Couple on a neon-lit city walk">
        <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-tight">
          Every street. Every venue.<br />
          <span className="text-gradient-blue-pink">A new kind of night.</span>
        </p>
      </ParallaxBand>



      {/* VISION */}
      <section className="py-32 px-6 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeUp}>
            <SectionLabel>Vision</SectionLabel>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.95]">
              A global,<br />
              <span className="text-gradient-blue-pink">permission-based system</span><br />
              for how people meet.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Starts with nightlife. Expands to everyday interactions.
            </p>
            <p className="text-2xl font-semibold tracking-tight mt-12">
              Approach turns real-world connection back on.
            </p>
          </motion.div>
        </div>
      </section>


      {/* VISION & EXIT STRATEGY */}
      <section className="py-24 px-6 border-t border-border/40 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Vision & Exit Strategy</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              A <span className="text-gradient-blue-pink">$1B exit</span> in 3 years.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              12 cities. One new metro every 90 days. Built for a strategic acquirer.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { stat: "12", label: "Cities", sub: "Target global footprint" },
              { stat: "90 days", label: "Cadence", sub: "Per city launch" },
              { stat: "$1B", label: "Exit target", sub: "Strategic acquisition" },
            ].map((item, i) => (
              <Card
                key={item.label}
                className={`p-8 text-center ${i === 2 ? "bg-primary/5 border-primary/30 glow-blue" : "bg-card/60 border-border/40"}`}
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient-blue-pink mb-3">
                  {item.stat}
                </div>
                <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">
                  {item.label}
                </div>
                <p className="text-sm text-muted-foreground/80">{item.sub}</p>
              </Card>
            ))}
          </div>

          <motion.p {...fadeUp} className="text-center text-muted-foreground max-w-3xl mx-auto">
            Following successful testing in Tel Aviv, Approach is scaling globally with a planned launch in a new metropolitan city every three months, proving the model across 12 major cities before a strategic exit.
          </motion.p>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Founder</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Who's building this.
            </h2>
          </motion.div>

          <motion.div {...fadeUp}>
            <Card className="p-8 md:p-12 bg-card/60 border-border/40">
              <div className="grid md:grid-cols-[auto,1fr] gap-10 items-center">
                <div className="flex flex-col items-center md:items-start gap-5">
                  <video
                    src="/__l5e/assets-v1/e2188f10-c183-4709-8c65-6bc78a874ab2/founder-profile.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-80 h-80 rounded-2xl object-cover border border-border/60"
                  />
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-1">Asher Tucker</h3>
                    <p className="text-primary font-medium mb-4">Founder & CEO, Approach</p>
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                      <a href={`mailto:${CONTACT_EMAIL}`}>
                        <Mail className="w-4 h-4 mr-2" /> Email Asher
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="min-w-0">
                  <Carousel
                    plugins={[autoplay.current]}
                    opts={{ loop: true, align: "start" }}
                    className="w-full"
                  >
                    <CarouselContent>
                      {FOUNDER_SLIDES.map((slide, idx) => (
                        <CarouselItem key={slide.title}>
                          <Card className="p-8 md:p-10 bg-background/60 border-border/40 min-h-[260px] flex flex-col justify-center">
                            <div className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
                              {String(idx + 1).padStart(2, "0")} / {String(FOUNDER_SLIDES.length).padStart(2, "0")}
                            </div>
                            <h4 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                              {slide.title}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                              {slide.body}
                            </p>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <div className="flex items-center justify-end gap-2 mt-4">
                      <CarouselPrevious className="static translate-y-0" />
                      <CarouselNext className="static translate-y-0" />
                    </div>
                  </Carousel>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="py-32 px-6 bg-gradient-to-br from-primary/10 via-background to-[hsl(var(--allow-pink))]/10">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp}>
            <Globe className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Let's build the layer<br />that turns strangers into moments.
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              15-minute intro. No pressure. See if there's a fit.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => setCalendlyOpen(true)}
                className="rounded-full px-10 py-6 text-base bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-all glow-blue"
              >
                <Calendar className="w-4 h-4 mr-2" /> Book an Intro Call
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-10 py-6 text-base border-border/60"
              >
                <a href={`mailto:${CONTACT_EMAIL}?subject=Approach%20—%20Investor%20inquiry`}>
                  <Mail className="w-4 h-4 mr-2" /> Email the Founder
                </a>
              </Button>
            </div>
            <div className="mt-10">
              <a
                href="https://approach.live"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 underline underline-offset-4"
              >
                Return to approach.live
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/40">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <button
              onClick={triggerEasterEgg}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="Approach"
            >
              <img src={approachLogo} alt="Approach" className="w-6 h-6 rounded" />
            </button>
            © {new Date().getFullYear()} Approach. Confidential investor materials.
          </div>
          <div className="text-xs text-muted-foreground/60">
            Not an offer to sell securities. For discussion purposes only.
          </div>
        </div>
      </footer>
      <Dialog open={calendlyOpen} onOpenChange={setCalendlyOpen}>
        <DialogContent className="max-w-4xl w-[95vw] h-[85vh] p-0 overflow-hidden border-0 sm:rounded-2xl flex flex-col">
          <DialogTitle className="sr-only">Book a Call</DialogTitle>
          <DialogDescription className="sr-only">Schedule a meeting with Approach</DialogDescription>
          <iframe
            src={`${CALENDLY_URL}?embed_type=Inline`}
            className="w-full h-full border-0"
            title="Calendly Scheduling"
          />
        </DialogContent>
      </Dialog>

      {/* Founder Message */}
      <Dialog
        open={founderOpen}
        onOpenChange={(open) => {
          setFounderOpen(open);
          if (!open) setFounderIntroDone(false);
        }}
      >
        <DialogContent className="max-w-3xl w-[95vw] p-0 overflow-hidden border-0 bg-transparent shadow-none">
          <DialogTitle className="sr-only">Founder Message</DialogTitle>
          <DialogDescription className="sr-only">A personal message from the founder of Approach</DialogDescription>
          <div className="liquid-glass rounded-3xl p-3 sm:p-4">
            <div className="relative rounded-2xl overflow-hidden aspect-video">
              <video
                ref={founderVideoRef}
                src={founderMessageVideo.url}
                className="w-full h-full object-contain rounded-2xl bg-black"
                controls
                playsInline
                  onEnded={() => {
                    setFounderOpen(false);
                  }}
              />
              {founderOpen && !founderIntroDone && (
                <VideoIntroOverlay
                  onComplete={() => {
                    setFounderIntroDone(true);
                    founderVideoRef.current?.play().catch(() => {});
                  }}
                />
              )}
            </div>

            <p className="text-center text-xs tracking-wide text-foreground/70 mt-3">
              A message from our founder, Asher Tucker
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Easter Egg */}
      <AnimatePresence>
        {easterEggVisible && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.img
              src={thankYouHashem.url}
              alt="Thank You Hashem"
              className="w-80 h-80 object-contain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InvestorsPage;
