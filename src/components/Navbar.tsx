import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import approachLogo from "@/assets/approach-logo-new.png";

interface NavbarProps {
  onOpenInvestor?: () => void;
}

const Navbar = ({ onOpenInvestor }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Safety", href: "#safety" },
    { label: "Pricing", href: "#pricing" },
    { label: "Investor", action: onOpenInvestor },
  ];



  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-6">
          <a href="#" className="flex items-center gap-2 text-xl md:text-2xl font-bold tracking-tighter text-foreground">
            <img src={approachLogo} alt="Approach" className="w-8 h-8 rounded-lg" />
            Approach
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) =>
              link.action ? (
                <button
                  key={link.label}
                  onClick={link.action}
                  className="text-sm text-foreground/90 hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/90 hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              )
            )}
            <Button
              className="rounded-full px-6 bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300 glow-blue"
              size="sm"
              asChild
            >
              <a href="https://myapproach.lovable.app" target="_blank" rel="noopener noreferrer">Get Approach</a>
            </Button>
          </div>


          {/* Mobile hamburger */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute top-5 right-6 text-foreground"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-7 h-7" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((link) =>
                link.action ? (
                  <button
                    key={link.label}
                    onClick={() => {
                      link.action?.();
                      setMobileOpen(false);
                    }}
                    className="text-3xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-3xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                )
              )}

              <Button
                className="rounded-full px-10 py-6 text-lg mt-4 bg-primary hover:bg-primary/90 glow-blue"
                asChild
              >
                <a href="https://myapproach.lovable.app" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>Get Approach</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
