import { motion } from "framer-motion";

export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 200, 0],
          y: [0, 120, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-20 w-96 h-96 rounded-full bg-sky-500/10 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -180, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-20 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[170px]"
      />

    </div>
  );
}