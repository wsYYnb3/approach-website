import { motion } from "framer-motion";
import { Shield, Lock, Timer, AlertTriangle } from "lucide-react";

const safetyFeatures = [
  {
    icon: Shield,
    title: "Consent-First",
    description: "No one approaches without explicit permission.",
    delay: 0,
  },
  {
    icon: Lock,
    title: "Identity Verified",
    description: "Selfie verification keeps it real.",
    delay: 0.1,
  },
  {
    icon: Timer,
    title: "Timed Windows",
    description: "5-minute encounters with built-in cooldowns.",
    delay: 0.2,
  },
  {
    icon: AlertTriangle,
    title: "One-Tap Safety",
    description: "Instant reporting. Always.",
    delay: 0.3,
  },
];

const Safety = () => {
  return (
    <section id="safety" className="min-h-screen flex items-center py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-[0.95]">
            Safety isn't a feature.
            <br />
            <span className="text-muted-foreground">It's the foundation.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safetyFeatures.map((feature) => (
            <motion.div
              key={feature.title}
              className="glass rounded-2xl p-6 text-center group hover:border-premium-gold/30 transition-colors duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: feature.delay }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="w-12 h-12 rounded-xl bg-premium-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-premium-gold/20 transition-colors duration-500">
                <feature.icon className="w-6 h-6 text-premium-gold" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Safety;
