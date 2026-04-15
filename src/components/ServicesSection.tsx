import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import serviceInstall from "@/assets/service-ac-install.jpg";
import serviceRepair from "@/assets/service-ac-repair.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceAirQuality from "@/assets/service-air-quality.jpg";
import serviceRooftop from "@/assets/service-rooftop.jpg";
import serviceDesign from "@/assets/service-design.jpg";
import servicePreventive from "@/assets/service-preventive.jpg";
import serviceEnergy from "@/assets/service-energy.jpg";

const residential = [
  { img: serviceInstall, title: "Infants - 3 to 15 months" },
  { img: serviceRepair, title: "Toddlers - 15 months to 2.9 years" },
  { img: serviceMaintenance, title: "Preschool - 2.9 to 4 years" },
  { img: serviceAirQuality, title: "Pre-K - 4 to 5 years" },
];

const commercial = [
  { img: serviceRooftop, title: "Wait or Lobby" },
  { img: serviceDesign, title: "Common Room" },
  { img: servicePreventive, title: "Classroom Hall Entrance" },
  { img: serviceEnergy, title: "Preschool Entrance" },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-background" ref={ref}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            Our
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-foreground mt-3">
            Programs
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {[
            { title: "Programs", items: residential },
            { title: "Our Facilities", items: commercial },
          ].map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.2 }}
            >
              <h3 className="font-heading text-xl font-bold uppercase text-primary mb-8 pb-3 border-b-2 border-primary">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {group.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="group relative overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                      <p className="font-heading text-xs sm:text-sm uppercase tracking-wider font-semibold text-primary-foreground">
                        {item.title}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
