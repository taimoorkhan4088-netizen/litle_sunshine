import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Heart, Smile, Users, Target, Sparkles } from "lucide-react";

const problems = {
  about: {
    title: "About Us",
    items: [
      { icon: BookOpen, text: "Welcome to Little Sunshine Daycare Center." },
      { icon: Heart, text: "We nurture young minds through early education childcare." },
      { icon: Smile, text: "Our bilingual program supports children in English and Spanish." },
    ],
  },
  mission: {
    title: "Our Mission",
    items: [
      { icon: Users, text: "Inspire learning, character building, and social skills." },
      { icon: Target, text: "Support emotional wellness and confidence in every child." },
      { icon: Sparkles, text: "Guide children to become compassionate and thoughtful individuals." },
    ],
  },
};

const ProblemSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            About Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-foreground mt-3">
            Welcome to Little Sunshine Daycare Center
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {Object.values(problems).map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.2 }}
            >
              <h3 className="font-heading text-2xl font-bold uppercase text-primary mb-8 pb-4 border-b-2 border-red-accent">
                {group.title}
              </h3>
              <div className="space-y-6">
                {group.items.map((item) => (
                  <div key={item.text} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-accent/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-red-accent" />
                    </div>
                    <p className="text-lg text-foreground font-medium pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
