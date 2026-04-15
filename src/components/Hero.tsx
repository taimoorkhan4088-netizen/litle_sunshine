import { motion } from "framer-motion";
import { Phone, BookOpen, Languages, Users } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster=""
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-slate-900/85 to-black/60" />
      </div>

      <div className="relative z-10 container-narrow w-full pt-32 mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.9] text-primary-foreground mb-6 mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            We Have a Bilingual Program
            <span className="text-red-accent">In English and Spanish</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-ice-blue/80 max-w-xl mb-8 font-body mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Early Education Childcare with a warm, nurturing environment for infants, toddlers, preschool, and pre-k.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-10 mx-auto text-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a href="#contact" className="btn-primary text-center">
              Interested in Enrolling?
            </a>
            <a href="tel:+19782582675" className="btn-accent text-center flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              We Accept Voucher
            </a>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3 mx-auto text-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="badge-trust text-primary-foreground border-primary-foreground/20 bg-primary-foreground/10 text-[10px] sm:text-xs">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" /> Early Education
            </div>
            <div className="badge-trust text-primary-foreground border-primary-foreground/20 bg-primary-foreground/10 text-[10px] sm:text-xs">
              <Users className="w-3 h-3 sm:w-4 sm:h-4" /> Childcare
            </div>
            <div className="badge-trust text-primary-foreground border-primary-foreground/20 bg-primary-foreground/10 text-[10px] sm:text-xs">
              <Languages className="w-3 h-3 sm:w-4 sm:h-4" /> EN / ES
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
