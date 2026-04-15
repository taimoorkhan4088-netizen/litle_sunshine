import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const offers = [
  { label: "Dedicated service to families and the Latino community.", highlight: "25+ YEARS" },
  { label: "Degree in mental health and private practice leadership.", highlight: "HUMAN SERVICES" },
  { label: "Consulting experience with DPH and CDC initiatives.", highlight: "PUBLIC HEALTH" },
  { label: "Vision for dynamic emergent curriculum and conscious discipline.", highlight: "HOLISTIC GROWTH" },
];

const OfferSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="offers" className="section-padding bg-secondary text-foreground" ref={ref}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            Meet the Founder and Executive Director
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase mt-3">
            Geraldo Pagan
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.label}
              className="bg-card border border-border p-6 text-center hover:border-red-accent/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <span className="font-heading text-2xl font-bold text-red-accent">{offer.highlight}</span>
              <p className="text-sm text-muted-foreground mt-2">{offer.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center font-heading text-lg uppercase tracking-wider text-red-accent"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          Supporting children, families, and community through early childhood education
        </motion.p>
      </div>
    </section>
  );
};

export default OfferSection;
