import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ParallaxBandProps {
  image: string;
  alt: string;
  height?: string;
  children?: React.ReactNode;
  overlayClassName?: string;
}

const ParallaxBand = ({
  image,
  alt,
  height = "h-[60vh] md:h-[70vh]",
  children,
  overlayClassName = "bg-gradient-to-b from-background/70 via-background/40 to-background/80",
}: ParallaxBandProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.1, 1.15]);

  return (
    <section
      ref={ref}
      className={`relative w-full ${height} overflow-hidden`}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y, scale }}
      >
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      <div className={`absolute inset-0 ${overlayClassName}`} />
      {children && (
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="text-center max-w-3xl mx-auto">{children}</div>
        </div>
      )}
    </section>
  );
};

export default ParallaxBand;
