import { motion } from "framer-motion";
import problemImg from "@/assets/problem-dating.jpg";

const Problem = () => {
  return (
    <section className="min-h-screen flex items-center py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-[0.95] mb-6">
              Dating apps killed chemistry.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed tracking-tight max-w-md">
              Swiping reduced people to pixels. Conversations replaced eye contact. 
              The spark moved from real rooms to glowing screens. We think that's broken.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <img
                src={problemImg}
                alt="Person alone scrolling through phone in dark room"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Desaturation overlay */}
              <div className="absolute inset-0 bg-background/20 mix-blend-saturation" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
