import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Send } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-background" ref={ref}>
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-foreground leading-tight">
              Contact
              <br />
              <span className="text-red-accent">Us...</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              We welcome your questions and enrollment inquiries. Contact us by phone or email, or send us a message using the form.
            </p>
            <a
              href="tel:+19782582675"
              className="btn-accent inline-flex items-center gap-2 mt-6"
            >
                <Phone className="w-4 h-4" /> 
              (978) 258-2675 / (978) 885-1134
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {submitted ? (
              <div className="bg-primary/5 border border-primary/20 p-12 text-center">
                <h3 className="font-heading text-2xl uppercase font-bold text-primary mb-2">Thank You!</h3>
                <p className="text-muted-foreground">We'll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  required
                  className="w-full bg-secondary border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  required
                  className="w-full bg-secondary border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="email"
                  placeholder="Mail Address"
                  required
                  className="w-full bg-secondary border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <select
                  required
                  className="w-full bg-secondary border border-border px-4 py-4 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select Program</option>
                  <option>Infants (3 to 15 months)</option>
                  <option>Toddlers (15 months to 2.9 years)</option>
                  <option>Preschool (2.9 to 4 years)</option>
                  <option>Pre-K (4 to 5 years)</option>
                  <option>General Inquiry</option>
                </select>
                <textarea
                  placeholder="Message"
                  required
                  className="w-full bg-secondary border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                ></textarea>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Submit
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
