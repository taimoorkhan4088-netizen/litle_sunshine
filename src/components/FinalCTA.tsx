import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone } from "lucide-react";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-secondary text-foreground" ref={ref}>
      <div className="container-narrow text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold uppercase leading-tight text-foreground">
            Ready to Join
            <br />
            <span className="text-red-accent">Our Community?</span>
          </h2>
          <p className="text-xl text-muted-foreground mt-4 mb-8">
            Contact Little Sunshine Daycare Center today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+19782582675" className="btn-accent inline-flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              (978) 258-2675
            </a>
            <a href="#contact" className="btn-primary text-center">
              Interested in Enrolling?
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
