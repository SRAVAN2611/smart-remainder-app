import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import { staggerContainer } from "../lib/motion";
import { cn } from "../lib/utils";

export default function AnimatedSection({ id, className, children }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.16,
  });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={staggerContainer}
      className={cn("section-shell", className)}
    >
      {children}
    </motion.section>
  );
}
