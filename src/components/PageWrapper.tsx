import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 14, rotate: 0.2 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -14, rotate: -0.2 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="container learning-trail max-w-6xl py-8 md:py-10"
    >
      {children}
    </motion.div>
  );
}
