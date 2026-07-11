import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaTrophy,
  FaCertificate,
} from "react-icons/fa";

const achievements = [
  {
    icon: <FaCode />,
    value: "200+",
    title: "Coding Problems",
  },
  {
    icon: <FaLaptopCode />,
    value: "2+",
    title: "Projects",
  },
  {
    icon: <FaTrophy />,
    value: "3+",
    title: "Hackathons",
  },
  {
    icon: <FaCertificate />,
    value: "1+",
    title: "Certification",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 px-6 bg-slate-900/30">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Highlights
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Achievements
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {achievements.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >

              <div className="text-5xl text-sky-400 flex justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold">
                {item.value}
              </h3>

              <p className="text-slate-400 mt-3">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}