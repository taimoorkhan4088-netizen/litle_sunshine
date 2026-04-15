import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "About Little Sunshine Daycare Center",
    a: "We nurture young minds and foster community through a comprehensive early education childcare program. We embrace an emergent curriculum that honors children's curiosity and creativity, and our conscious discipline approach encourages self-regulation, empathy, and social responsibility.",
  },
  {
    q: "Our Mission",
    a: "The mission of Little Sunshine Daycare is to support the development of children in Lawrence and surrounding communities through a program that inspires learning, character building, social skills, emotional wellness, and confidence.",
  },
  {
    q: "Meet the Director",
    a: "My name is Johanneryck (Johan) Valladares. Born in Caracas, Venezuela, I bring 17 years of experience in early childhood education, including 4 years as Director at Pine Village Preschool at Jamaica Plain. I am dedicated to creating a nurturing environment where children can thrive.",
  },
  {
    q: "Meet the Founder and Executive Director",
    a: "Geraldo Pagan is a proud father and grandfather with over 25 years of dedication to community Human Services. He holds a degree in mental health, runs a private practice, and founded Little Sunshine Daycare Center to support families through conscious discipline and holistic child development.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-secondary" ref={ref}>
      <div className="container-narrow max-w-3xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            About
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-foreground mt-3">
            Us
          </h2>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-card border border-border"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-heading text-sm uppercase tracking-wider font-bold text-foreground">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
