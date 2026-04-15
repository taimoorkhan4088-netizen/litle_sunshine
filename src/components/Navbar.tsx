import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinksLeft = [
  { label: "About", href: "#solution" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#offers" },
  { label: "Testimonials", href: "#testimonials" },
];

const navLinksRight = [
  
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-narrow flex items-center justify-between py-3 md:py-4 px-4 md:px-8 gap-4">
        {/* Left nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-end min-w-0">
          {navLinksLeft.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-heading text-xs uppercase tracking-[0.15em] text-primary-foreground/90 hover:text-primary-foreground transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Center logo - shrinks on scroll */}
        <a
          href="#"
          className="flex-shrink-0 flex items-center justify-center"
        >
          <img
            src={logo}
            alt="Best Service Air"
            className={`object-contain transition-all duration-300 ${
              scrolled ? "w-20 md:w-24 h-auto" : "w-28 md:w-40 h-auto"
            }`}
          />
        </a>

        {/* Right nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center min-w-0">
          {navLinksRight.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-heading text-xs uppercase tracking-[0.15em] text-primary-foreground/90 hover:text-primary-foreground transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+17606198235"
            className="flex items-center gap-2 font-heading text-xs uppercase tracking-wider text-primary-foreground/80 hover:text-primary-foreground transition-colors ml-2"
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span className="hidden xl:inline">(760) 619-8235</span>
          </a>
          <a href="#contact" className="btn-accent text-xs !py-3 !px-6 flex-shrink-0">
            Free Estimate
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-primary-foreground p-2 flex-shrink-0 ml-auto"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden bg-navy-deep/98 backdrop-blur-md border-t border-primary-foreground/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {[...navLinksLeft, ...navLinksRight].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-heading text-sm uppercase tracking-[0.15em] text-primary-foreground/80 hover:text-primary-foreground py-2 border-b border-primary-foreground/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+17606198235"
                className="btn-accent text-center flex items-center justify-center gap-2 mt-2"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary text-center">
                Free Estimate
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
