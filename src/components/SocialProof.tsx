import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "I actually met someone. In person. It was terrifying and wonderful.",
    author: "Sarah, 28",
  },
  {
    quote: "For the first time, I felt like I had real control over who approached me.",
    author: "Maya, 25",
  },
  {
    quote: "No awkward DMs. No ghosting. Just a real conversation at a real bar.",
    author: "James, 31",
  },
];

const SocialProof = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          What people are saying
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="glass rounded-2xl p-8 relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Quote className="w-8 h-8 text-allow-pink/30 mb-4" />
              <p className="text-foreground font-sans text-lg leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <p className="text-sm text-muted-foreground">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
