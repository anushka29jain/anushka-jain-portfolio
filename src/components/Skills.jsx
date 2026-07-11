import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact />, level: 90 },
  { name: "JavaScript", icon: <FaJs />, level: 90 },
  { name: "HTML", icon: <FaHtml5 />, level: 95 },
  { name: "CSS", icon: <FaCss3Alt />, level: 90 },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
  { name: "Node.js", icon: <FaNodeJs />, level: 80 },
  { name: "Express.js", icon: <SiExpress />, level: 80 },
  { name: "MongoDB", icon: <SiMongodb />, level: 80 },
  { name: "Git & GitHub", icon: <FaGithub />, level: 85 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            My Expertise
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Skills
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6"
            >

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-4">

                  <span className="text-3xl text-sky-400">
                    {skill.icon}
                  </span>

                  <span className="text-lg font-semibold">
                    {skill.name}
                  </span>

                </div>

                <span className="text-sky-400 font-bold">
                  {skill.level}%
                </span>

              </div>

              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${skill.level}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    delay: index * 0.1,
                  }}
                  className="h-full bg-gradient-to-r from-sky-400 to-cyan-300 rounded-full"
                />

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}