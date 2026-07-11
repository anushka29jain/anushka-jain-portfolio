import { motion } from "framer-motion";

const particles = Array.from({ length: 20 });

export default function FloatingParticles() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {particles.map((_, index) => {
        const size = Math.random() * 8 + 4;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;

        return (
          <motion.div
            key={index}
            className="absolute rounded-full bg-sky-400/30"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              bottom: "-20px",
            }}
            animate={{
              y: [-20, -window.innerHeight - 100],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}