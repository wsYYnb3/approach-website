import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryItems = [
  { label: "Rooftop bar at sunset", img: gallery1 },
  { label: "Candlelit café date", img: gallery2 },
  { label: "Laughing at a lounge", img: gallery3 },
  { label: "City walk — neon glow", img: gallery4 },
  { label: "Two hands almost touching", img: gallery5 },
  { label: "Cocktails for two", img: gallery6 },
];

const Gallery = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-center leading-[0.95]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Real places. Real people.
          <br />
          <span className="text-gradient-blue-pink">Real chemistry.</span>
        </motion.h2>
      </div>

      {/* Scrollable gallery */}
      <div className="flex gap-4 px-6 overflow-x-auto pb-4 no-scrollbar cursor-grab active:cursor-grabbing touch-pan-x">
        {galleryItems.map((item, i) => (
          <motion.div
            key={item.label}
            className="flex-shrink-0 w-72 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden relative group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              draggable={false}
            />
            {/* Warm gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-premium-gold/3 to-allow-pink/3" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
