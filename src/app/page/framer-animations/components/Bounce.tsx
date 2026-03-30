import { motion } from "framer-motion";
import React from "react";

export default function Bounce() {
  return (
    <motion.div
      animate={{
        x: [-10, 10, -10, 10, -10],
        y: [-10, 10, -10, 10, -10],
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      <div className="bg-red-500 w-60 h-60" />
    </motion.div>
  );
}
