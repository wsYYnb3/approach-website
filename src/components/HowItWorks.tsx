import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import step2Matchmaker from "@/assets/step2-matchmaker.png";
import step2Allow from "@/assets/step2-allow.png";
import step3Img from "@/assets/step3-approach.jpg";

interface StepProps {
  step: number;
  headline: string;
  body: string;
  accentColor: string;
  glowClass: string;
}

const Step = ({ step, headline, body, accentColor, glowClass }: StepProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.2, 0.5], [1, 1.05]);

  return (
    <section ref={ref} className="min-h-screen flex items-center py-24 relative overflow-hidden">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ scale }}
      >
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full ${glowClass} blur-[180px] opacity-20`} />
      </motion.div>

      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className={`inline-block text-sm font-medium tracking-widest uppercase mb-6 ${accentColor}`}>
            Step {step}
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.9] mb-8">
            {headline}
          </h2>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {body}
          </motion.p>
        </motion.div>

        {/* Visual element */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {step === 1 && (
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 rounded-full bg-allow-pink/20 animate-pulse-glow" />
              <div className="absolute inset-4 rounded-full bg-allow-pink/30 animate-pulse-glow [animation-delay:0.5s]" />
              <div className="absolute inset-8 rounded-full bg-allow-pink/40 animate-pulse-glow [animation-delay:1s]" />
              <div className="absolute inset-12 rounded-full bg-allow-pink/60 flex items-center justify-center">
                <span className="text-2xl">✦</span>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              {/* Phone 1: AI Matchmaker view */}
              <motion.div
                className="relative w-[180px] sm:w-[240px] shrink-0"
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                viewport={{ once: true }}
              >
                <p className="text-xs text-muted-foreground text-center mb-3 tracking-wide uppercase">She reviews his profile</p>
                <div className="relative rounded-[2rem] border-[4px] border-muted-foreground/30 bg-black shadow-2xl" style={{ aspectRatio: '9/19.5' }}>
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20" />
                  <div className="absolute inset-[2px] rounded-[1.8rem] overflow-hidden">
                    <img
                      src={step2Matchmaker}
                      alt="AI Matchmaker showing compatibility score and conversation starter"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Arrow */}
              <motion.div
                className="text-allow-pink text-2xl sm:text-3xl shrink-0"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                viewport={{ once: true }}
              >
                <span className="hidden sm:inline">→</span>
                <span className="sm:hidden">↓</span>
              </motion.div>

              {/* Phone 2: Photo reveal + Allow */}
              <motion.div
                className="relative w-[180px] sm:w-[240px] shrink-0"
                initial={{ x: 40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="text-xs text-muted-foreground text-center mb-3 tracking-wide uppercase">She taps Allow</p>
                <div className="relative rounded-[2rem] border-[4px] border-muted-foreground/30 bg-black shadow-2xl" style={{ aspectRatio: '9/19.5' }}>
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20" />
                  <div className="absolute inset-[2px] rounded-[1.8rem] overflow-hidden">
                    <img
                      src={step2Allow}
                      alt="Profile photo revealed with Allow button"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          )}
          {step === 3 && (
            <motion.div
              className="rounded-2xl overflow-hidden max-w-2xl w-full relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              viewport={{ once: true }}
            >
              <img
                src={step3Img}
                alt="Man approaching a woman at an upscale bar"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent rounded-2xl" />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      headline: "She sends a signal.",
      body: "When she notices someone interesting nearby, she sends a subtle, anonymous signal. No profile browsing. No swiping. Just presence.",
      accentColor: "text-allow-pink",
      glowClass: "bg-allow-pink",
    },
    {
      step: 2,
      headline: "She decides who approaches.",
      body: "She reviews his profile. If she's interested, she grants permission to approach. If not, he never knows she was there.",
      accentColor: "text-allow-pink",
      glowClass: "bg-allow-pink",
    },
    {
      step: 3,
      headline: "He walks over. In person.",
      body: "A 5-minute window opens. No chat. No DMs. He approaches in real life, respectfully, with permission already granted. Chemistry happens face to face.",
      accentColor: "text-approach-blue",
      glowClass: "bg-approach-blue",
    },
  ];

  return (
    <div id="how-it-works">
      {steps.map((s) => (
        <Step key={s.step} {...s} />
      ))}
    </div>
  );
};

export default HowItWorks;
