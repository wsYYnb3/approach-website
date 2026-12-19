import {
  Hand,
  ShieldCheck,
  Sparkles,
  MapPin,
  Users,
  Clock,
  Eye,
  BadgeCheck,
  Heart,
  Database,
  Shield,
  Zap,
  Cloud,
  Lock,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import approachLogo from "@/assets/approach-logo.png";

import {
  UserJourneyAnimation,
  AICoachingAnimation,
  BoardGenerationAnimation,
  GoalCompletionAnimation,
  AdminWorkflowAnimation,
} from "@/components/showcase/AnimatedWalkthroughPlaceholders";

const features = [
  {
    icon: Hand,
    title: "Signal & Allow",
    description: "Women send a discreet signal in real venues. Men can only approach once explicitly allowed.",
    tags: ["Consent-First", "Real-Time", "In-Person"],
  },
  {
    icon: BadgeCheck,
    title: "Identity Verification",
    description: "Every profile is ID-verified, eliminating catfishing and creating accountability from day one.",
    tags: ["Trust", "Verified", "Safe"],
  },
  {
    icon: Sparkles,
    title: "AI Matchmaker",
    description: "An AI concierge learns your vibe and suggests venues, times, and people aligned with your taste.",
    tags: ["AI", "Personalized", "Smart"],
  },
  {
    icon: MapPin,
    title: "Venue Discovery",
    description: "Curated cocktail bars, lounges, and rooftops where Approach members are signaling tonight.",
    tags: ["Location", "Curated", "Live"],
  },
  {
    icon: Clock,
    title: "Timed Windows",
    description: "Signals expire automatically. No endless inboxes — just real moments, in real time.",
    tags: ["Ephemeral", "Privacy", "Focus"],
  },
  {
    icon: Eye,
    title: "Anonymous by Default",
    description: "Profiles stay private until both sides consent. You control who sees you, always.",
    tags: ["Privacy", "Control", "Discreet"],
  },
  {
    icon: ShieldCheck,
    title: "One-Tap Safety",
    description: "Built-in panic, share-location, and reporting tools woven through every interaction.",
    tags: ["Safety", "Trust", "Support"],
  },
  {
    icon: Users,
    title: "Real-World Profiles",
    description: "No swipe decks. Profiles surface only when chemistry is already on the table.",
    tags: ["Authentic", "Relevant", "Human"],
  },
  {
    icon: Heart,
    title: "Cinematic Experience",
    description: "A dark, editorial UI that feels closer to a luxury hotel than a dating app.",
    tags: ["Design", "Brand", "Premium"],
  },
];

const walkthroughs = [
  {
    title: "User Journey",
    description: "From sign-up and ID verification to sending a signal and meeting in person.",
    tags: ["Onboarding", "Verify", "Signal", "Approach"],
    Animation: UserJourneyAnimation,
  },
  {
    title: "Signal & Consent Flow",
    description: "How the consent-first signal-and-allow mechanic works end to end.",
    tags: ["Signal", "Allow", "Approach"],
    Animation: AICoachingAnimation,
  },
  {
    title: "AI Matchmaker",
    description: "The AI concierge learns your vibe and suggests venues and people.",
    tags: ["AI", "Vibe", "Suggestions"],
    Animation: BoardGenerationAnimation,
  },
  {
    title: "Connection Confirmed",
    description: "The moment a signal is allowed and a real-world introduction is unlocked.",
    tags: ["Consent", "Match", "Meet"],
    Animation: GoalCompletionAnimation,
  },
  {
    title: "Safety Center",
    description: "Live trust signals, verification status, and one-tap safety tools.",
    tags: ["Safety", "Trust", "Admin"],
    Animation: AdminWorkflowAnimation,
  },
];

const techStack = [
  { name: "React", description: "Component-based UI" },
  { name: "TypeScript", description: "Type-safe development" },
  { name: "Tailwind CSS", description: "Design system tokens" },
  { name: "Framer Motion", description: "Scroll-driven animation" },
  { name: "Vite", description: "Lightning-fast bundler" },
  { name: "Cloud", description: "Backend & auth" },
];

const backendHighlights = [
  { icon: Database, title: "Profiles & Signals", description: "Relational schema for users, venues, and live signals." },
  { icon: Shield, title: "Row-Level Security", description: "Strict RLS policies so only consenting parties see data." },
  { icon: Zap, title: "Edge Functions", description: "Real-time signal matching and notification delivery." },
  { icon: Cloud, title: "Media Storage", description: "Verified profile photos with private access controls." },
  { icon: Lock, title: "ID Verification", description: "Government-ID auth flow with verified-only entry." },
];

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center gap-6">
            <img src={approachLogo} alt="Approach" className="w-20 h-20 rounded-2xl" />
            <div>
              <Badge variant="secondary" className="mb-4">Case Study</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Approach — Meet Someone Real
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A consent-first social app that turns real-world venues into safe, intentional spaces for in-person connection.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">9+</div>
                <div className="text-sm text-muted-foreground">Features Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">Full-Stack</div>
                <div className="text-sm text-muted-foreground">Architecture</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">ID-Verified Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">Consent-First</div>
                <div className="text-sm text-muted-foreground">By Design</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Feature Highlights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The mechanics behind a dating experience built around consent, chemistry, and real life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {feature.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Walkthroughs */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Product Walkthroughs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Animated previews of the core flows that make Approach feel different from any dating app.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {walkthroughs.map((walkthrough, index) => {
              const AnimationComponent = walkthrough.Animation;
              return (
                <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div>
                      <CardTitle className="text-lg">{walkthrough.title}</CardTitle>
                      <CardDescription className="mt-1">{walkthrough.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video rounded-lg overflow-hidden mb-4 border">
                      <AnimationComponent />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {walkthrough.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Tech Stack</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Modern, scalable foundations for a cinematic, real-time product.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="px-6 py-4 rounded-xl bg-card border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="font-semibold text-foreground">{tech.name}</div>
                <div className="text-xs text-muted-foreground">{tech.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Backend */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Backend Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A trust-first backend designed for real-time signals, verified identities, and safety at scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {backendHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-6 rounded-xl bg-card border">
                  <div className="w-10 h-10 rounded-lg bg-accent/50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto max-w-4xl text-center">
          <img src={approachLogo} alt="Approach" className="h-16 w-16 mx-auto mb-6 rounded-2xl" />
          <h2 className="text-3xl font-bold text-foreground mb-4">Want Something Like This?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            I build full-stack web applications with AI integration, real-time features, and beautiful design. Let's talk about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2" asChild>
              <a href="https://72hrwebsites.com/#booking" target="_blank" rel="noopener noreferrer">
                Get in Touch <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="https://youapproachme.lovable.app" target="_blank" rel="noopener noreferrer">
                View Live Site <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
