import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";
import joeImg from "@/assets/joe-rodriguez.jpg";

const points = [
  "17 Years of Early Childhood Education Experience",
  "4 Years as Director at Pine Village Preschool",
  "Bachelor's Degree in Early Childhood Education",
  "Committed to Kindness, Empathy, and Community",
  "Dedicated to Supporting Families and Staff",
];

const SolutionSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solution" className="section-padding bg-primary text-primary-foreground" ref={ref}>
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-ice-blue font-semibold">
              Meet the Director
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase mt-3 mb-6 leading-tight">
              Johanneryck (Johan)
              <br />
              <span className="text-red-accent">Valladares</span>
            </h2>
            <p className="text-base sm:text-lg text-ice-blue/80 mb-8 leading-relaxed">
              Born in Caracas, Venezuela, Johan is passionate about creating a nurturing environment where children thrive through strong relationships, curiosity, and creativity.
            </p>
            <div className="space-y-4">
              {points.map((point, i) => (
                <motion.div
                  key={point}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <CheckCircle className="w-5 h-5 text-red-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={joeImg}
                alt="Johanneryck Valladares - Director"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-heading text-xl uppercase tracking-wider text-primary-foreground">Johanneryck (Johan) Valladares</p>
              <p className="text-ice-blue/60 text-sm mt-1">Director</p>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-red-accent px-6 py-3">
              <span className="font-heading text-sm uppercase tracking-wider text-accent-foreground font-bold">17 Years</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
