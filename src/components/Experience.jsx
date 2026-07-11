import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    role: "Social Media Intern",
    company: "Codebyt",
    duration: "March 2026 – April 2026",
    description:
      "Developed high-quality and engaging social media content aligned with brand objectives. Collaborated on content strategy, maintained visual consistency, and contributed to increasing brand engagement across digital platforms.",
  },
  {
    role: "Social Media Intern",
    company: "Teens Of God NGO",
    duration: "August 2024 – October 2025",
    description:
      "Developed and scheduled social media posts using structured content calendars to ensure a consistent online presence. Assisted in content planning, audience engagement, and brand communication initiatives.",
  },
];

export default function  Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Professional Journey
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Experience
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-sky-500 ml-6">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              className="mb-12 ml-10 relative"
            >

              <span className="absolute -left-[58px] w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white">
                <FaBriefcase />
              </span>

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 transition-all duration-300 hover:border-sky-400 hover:-translate-y-2">

                <h3 className="text-2xl font-bold text-white">
                  {exp.role}
                </h3>

                <p className="text-sky-400 mt-2 font-medium">
                  {exp.company}
                </p>

                <p className="text-slate-400 text-sm mt-2">
                  {exp.duration}
                </p>

                <p className="text-slate-300 leading-8 mt-5">
                  {exp.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}