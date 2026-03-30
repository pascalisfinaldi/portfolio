import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

export default function App() {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, 100, { duration: 5 });

    return animation.stop;
  }, [count]);

  return (
    <motion.div className="text-red-400 font-bold text-4xl">
      {rounded}
    </motion.div>
  );
}
