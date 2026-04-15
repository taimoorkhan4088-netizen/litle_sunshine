import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, DollarSign, BadgeCheck, Siren } from "lucide-react";

const usps = [
  { icon: Award, title: "Wait or Lobby", desc: "Comfortable space for families during drop-off and pick-up." },
  { icon: DollarSign, title: "Common Room", desc: "Shared learning area for collaborative activities and play." },
  { icon: BadgeCheck, title: "Toddler and Preschool Rooms", desc: "Classrooms designed for age-appropriate early learning." },
  { icon: Siren, title: "Pre-K and GM Room", desc: "Dedicated spaces for preparation, movement, and development." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            Our
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-foreground mt-3">
            Facilities
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((item, i) => (
            <motion.div
              key={item.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-16 h-16 bg-primary mx-auto mb-5 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-base uppercase tracking-wider font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
