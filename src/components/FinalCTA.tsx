import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Smartphone, Monitor, Share, PlusSquare, MoreVertical, Download } from "lucide-react";

import { APP_URL } from "@/lib/company";

const APP_HOST = new URL(APP_URL).host;

const FinalCTA = () => {
  return (
    <section className="min-h-screen flex items-center py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-approach-blue/8 blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] rounded-full bg-allow-pink/6 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 text-center max-w-3xl">
        <motion.h2
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Ready to meet someone real?
        </motion.h2>

        <motion.p
          className="text-lg text-muted-foreground mb-10 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Add Approach to your home screen and start connecting tonight.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Button
            size="lg"
            className="rounded-full px-12 py-7 text-lg bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300 glow-blue mb-6"
            asChild
          >
            <a href={APP_URL} target="_blank" rel="noopener noreferrer">Get Approach</a>
          </Button>

          <p className="text-sm text-muted-foreground mb-8">
            Available as a web app, no app store needed.
          </p>

          <div className="flex items-center justify-center gap-4 text-muted-foreground mb-12">
            <div className="flex items-center gap-2 text-sm">
              <Smartphone className="w-4 h-4" />
              <span>iPhone</span>
            </div>
            <span className="text-border">·</span>
            <div className="flex items-center gap-2 text-sm">
              <Smartphone className="w-4 h-4" />
              <span>Android</span>
            </div>
            <span className="text-border">·</span>
            <div className="flex items-center gap-2 text-sm">
              <Monitor className="w-4 h-4" />
              <span>Desktop</span>
            </div>
          </div>
        </motion.div>

        {/* Install instructions */}
        <motion.div
          className="max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">How to add to your home screen</p>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {/* iPhone */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="w-4 h-4 text-foreground" />
                <span className="text-sm font-semibold text-foreground">iPhone (Safari)</span>
              </div>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">1</span>
                  <span>Open <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{APP_HOST}</a> in Safari</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">2</span>
                  <span className="flex items-center gap-1.5">Tap the Share button <Share className="w-3.5 h-3.5 inline" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">3</span>
                  <span className="flex items-center gap-1.5">Tap "Add to Home Screen" <PlusSquare className="w-3.5 h-3.5 inline" /></span>
                </li>
              </ol>
            </div>

            {/* Android */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="w-4 h-4 text-foreground" />
                <span className="text-sm font-semibold text-foreground">Android (Chrome)</span>
              </div>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">1</span>
                  <span>Open <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{APP_HOST}</a> in Chrome</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">2</span>
                  <span className="flex items-center gap-1.5">Tap the menu <MoreVertical className="w-3.5 h-3.5 inline" /> (three dots)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary mt-0.5">3</span>
                  <span className="flex items-center gap-1.5">Tap "Add to Home screen" <Download className="w-3.5 h-3.5 inline" /></span>
                </li>
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
