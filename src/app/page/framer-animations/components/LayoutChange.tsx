import { motion } from "framer-motion";
import React, { ReactNode } from "react";

interface Props {
  isOpen: boolean;
  children: ReactNode;
}

export default function LayoutChange(props: Props) {
  const { isOpen, children } = props;

  return (
    <div>
      <motion.div
        transition={{ duration: 0.5 }}
        initial={{ borderRadius: 20 }}
        layout
        className={`flex items-center justify-center bg-white text-xs ${
          isOpen ? "h-[40vh] w-[75vw]" : "h-[10vh] w-[20vw]"
        }`}
      >
        {children}
      </motion.div>
    </div>
  );
}
