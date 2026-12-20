import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { APP_URL } from "@/lib/company";

const tiers = [
  {
    name: "30-Minute Boost",
    price: "$6",
    period: "per boost",
    description: "Perfect for a quick session to command attention in high-density areas.",
    features: ["Everything in Free", "30 minutes of boosted visibility", "Priority signal delivery"],
    accent: false,
    gold: false,
  },
  {
    name: "1-Hour Boost",
    price: "$10",
    period: "per boost",
    description: "Keep the momentum going and stay at the top of the radar during your night out.",
    features: ["Everything in Free", "60 minutes of boosted visibility", "Priority signal delivery"],
    accent: true,
    gold: false,
  },
  {
    name: "90-Minute Boost",
    price: "$14",
    period: "per boost",
    description: "Maximum visibility for the whole evening. Own the room from start to finish.",
    features: ["Everything in Free", "90 minutes of boosted visibility", "Top-of-radar placement"],
    accent: false,
    gold: true,
  },
];


const Pricing = () => {
  return (
    <section id="pricing" className="min-h-screen flex items-center py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-4">
            Free to connect.<br />Boost to stand out.
          </h2>
          <p className="text-lg text-muted-foreground">
            Approach is free for everyone. Buy boosts to get seen in the moment.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              className={`rounded-2xl p-8 border transition-all duration-500 ${
                tier.gold
                  ? "border-premium-gold/40 glow-gold bg-card"
                  : tier.accent
                  ? "border-approach-blue/30 glow-blue bg-card"
                  : "border-border/30 bg-card/50"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h3 className={`text-lg font-semibold mb-2 ${tier.gold ? "text-premium-gold" : ""}`}>
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-bold tracking-tighter">{tier.price}</span>
                <span className="text-muted-foreground text-sm">{tier.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{tier.description}</p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 ${tier.gold ? "text-premium-gold" : "text-primary"}`} />
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`w-full rounded-full ${
                  tier.gold
                    ? "bg-premium-gold text-accent-foreground hover:bg-premium-gold/90"
                    : tier.accent
                    ? "bg-primary hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                } hover:scale-[1.02] transition-all duration-300`}
              >
                <a href={APP_URL} target="_blank" rel="noopener noreferrer">Get {tier.name}</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
