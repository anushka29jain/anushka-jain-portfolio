import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    institute: "Guru Gobind Singh Indraprastha University",
    duration: "2024 – 2028",
    extra: "CGPA: 7.7/10",
  },
  {
    degree: "Class 12th (Science Stream)",
    institute: "Khemo Devi Public School, Delhi",
    duration: "2023 – 2024",
    extra: "",
  },
  {
    degree: "Class 10th",
    institute: "Ryan International School, Gurgaon",
    duration: "2021 – 2022",
    extra: "",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Academic Journey
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Education
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="space-y-8">

          {education.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 transition-all"
            >

              <div className="flex items-start gap-6">

                <div className="w-16 h-16 rounded-full bg-sky-500 flex items-center justify-center flex-shrink-0">
                  <FaGraduationCap size={28} />
                </div>

                <div>

                  <h3 className="text-2xl font-bold">
                    {item.degree}
                  </h3>

                  <p className="text-sky-400 mt-2">
                    {item.institute}
                  </p>

                  <p className="text-slate-400 mt-3">
                    {item.duration}
                  </p>

                  {item.extra && (
                    <p className="text-slate-400 mt-3">
                      {item.extra}
                    </p>
                  )}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}