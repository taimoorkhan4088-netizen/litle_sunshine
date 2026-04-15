import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "In our Infant classroom, expect a warm and nurturing environment that honors each child's unique pace and curiosity. Our emergent curriculum builds trust, social-emotional growth, and exploration through sensory play.",
    name: "Infants",
    role: "3 to 15 months",
  },
  {
    text: "In our Toddler classroom, children learn through interactive play, art, and music. Educators support each child's interests and needs, fostering independence, friendship skills, and a love of learning.",
    name: "Toddlers",
    role: "15 months to 2.9 years",
  },
  {
    text: "In Preschool, our emergent curriculum weaves together play, exploration, and intentional learning tailored to each child. We nurture problem-solving, critical thinking, and confident learners.",
    name: "Preschool",
    role: "2.9 to 4 years",
  },
  {
    text: "Our Pre-K classroom balances structure and exploration to prepare children for kindergarten and beyond. Through engaging activities, we build confidence, curiosity, and a strong foundation for future success.",
    name: "Pre-K",
    role: "4 to 5 years",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="section-padding bg-secondary" ref={ref}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-red-accent font-semibold">
            Program
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-foreground mt-3">
            Highlights
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-gold text-gold" />
            ))}
            <span className="ml-2 font-heading text-sm text-muted-foreground uppercase tracking-wider">
              Little Sunshine Daycare Center
            </span>
          </div>
        </motion.div>

        {/* Slider */}
        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden relative min-h-[240px] sm:min-h-[200px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-card p-6 sm:p-10 border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-foreground/80 text-base sm:text-lg mb-6 leading-relaxed italic">
                  "{testimonials[current].text}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-heading text-sm uppercase tracking-wider font-bold text-foreground">
                    {testimonials[current].name}
                  </p>
                  <p className="text-xs text-muted-foreground">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-2.5 h-2.5 transition-all ${
                    i === current ? "bg-red-accent scale-125" : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
