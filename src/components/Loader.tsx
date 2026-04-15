import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 500);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Airflow lines */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ice-blue/20 to-transparent animate-airflow" />
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-ice-blue/15 to-transparent animate-airflow-delay" />
            <div className="absolute top-2/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ice-blue/10 to-transparent animate-airflow-delay-2" />
          </div>

          {/* Fan silhouette */}
          <div className="absolute opacity-10">
            <svg className="w-64 h-64 animate-spin-slow" viewBox="0 0 100 100" fill="none">
              <path d="M50 10 C55 25, 70 30, 50 50 C30 30, 45 25, 50 10Z" fill="hsl(200,60%,94%)" />
              <path d="M90 50 C75 55, 70 70, 50 50 C70 30, 75 45, 90 50Z" fill="hsl(200,60%,94%)" />
              <path d="M50 90 C45 75, 30 70, 50 50 C70 70, 55 75, 50 90Z" fill="hsl(200,60%,94%)" />
              <path d="M10 50 C25 45, 30 30, 50 50 C30 70, 25 55, 10 50Z" fill="hsl(200,60%,94%)" />
            </svg>
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 flex flex-col items-center"
          >
            <img src={logo} alt="Little Sunshine Daycare Center" className="logo-clean w-48 md:w-64 mb-4" />
            <div className="w-32 h-0.5 bg-ice-blue/30 mt-4 overflow-hidden">
              <motion.div
                className="h-full bg-ice-blue"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
