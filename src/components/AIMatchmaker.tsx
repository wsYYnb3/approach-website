import { motion } from "framer-motion";
import { Sparkles, Brain, ShieldCheck, MessageSquareText } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Deep Compatibility",
    description: "Our AI analyzes values, interests, and personality to surface what actually matters, not just surface-level filters.",
  },
  {
    icon: MessageSquareText,
    title: "Instant Summaries",
    description: "No scrolling through bios. The AI distills each person's profile into a clear, honest snapshot so she can decide fast.",
  },
  {
    icon: Sparkles,
    title: "Conversation Starters",
    description: "The AI suggests natural icebreakers based on shared interests, so the in-person approach feels effortless.",
  },
  {
    icon: ShieldCheck,
    title: "Trust Signals",
    description: "Verification status, mutual connections, and behavioral patterns, all summarized so she feels confident before saying Allow.",
  },
];

const AIMatchmaker = () => {
  return (
    <section className="min-h-screen flex items-center py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-allow-pink/10 blur-[200px]" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-approach-blue/10 blur-[150px]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block text-sm font-medium tracking-widest uppercase mb-6 text-allow-pink">
            AI-Powered
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.9] mb-8">
            Your AI Matchmaker
            <br />
            <span className="text-muted-foreground">does the homework.</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed tracking-tight">
            Instead of endless scrolling, our AI summarizes compatibility, highlights what matters, and gives her everything she needs to decide, in seconds.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-allow-pink/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="w-10 h-10 rounded-xl bg-allow-pink/10 flex items-center justify-center mb-5 group-hover:bg-allow-pink/20 transition-colors">
                <feature.icon className="w-5 h-5 text-allow-pink" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIMatchmaker;
