import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import approachLogo from "@/assets/approach-logo.jpg";

const WORD = "Approach";
const WORD_START = 1.5;
const LETTER_STEP = 0.11;
const END_AT = 4400;

interface VideoIntroOverlayProps {
  onComplete: () => void;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const VideoIntroOverlay = ({ onComplete }: VideoIntroOverlayProps) => {
  const [visible, setVisible] = useState(true);
  const [glow, setGlow] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (prefersReducedMotion()) {
      finish();
      return;
    }

    const timers = [
      window.setTimeout(
        () => setGlow(true),
        (WORD_START + WORD.length * LETTER_STEP) * 1000,
      ),
      window.setTimeout(finish, END_AT),
    ];

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-background rounded-2xl overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 opacity-70 bg-[radial-gradient(60%_60%_at_50%_45%,hsl(var(--approach-blue)/0.28),transparent_70%)]" />

          <motion.img
            src={approachLogo}
            alt="Approach"
            className="relative w-24 h-24 sm:w-28 sm:h-28 object-contain mix-blend-screen drop-shadow-[0_0_30px_hsl(var(--approach-blue)/0.55)]"
            initial={{ scale: 4.2, opacity: 0, filter: "blur(14px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          <div
            className={`relative flex items-center text-3xl sm:text-5xl font-extrabold tracking-[0.22em] uppercase text-foreground ${
              glow ? "neon-pulse" : ""
            }`}
          >
            {WORD.split("").map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: WORD_START + i * LETTER_STEP,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-4 right-4 text-[11px] uppercase tracking-[0.2em] text-foreground/60 hover:text-foreground transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoIntroOverlay;
