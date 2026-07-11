import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Tax-Eaze",
    description:
      "A full-stack tax management platform built using the MERN stack with authentication, dashboards, tax calculations, and responsive UI.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://tax-eaze.vercel.app/",
    github: "https://github.com/anushka29jain",
    color: "from-sky-500 to-cyan-500",
  },
  {
    title: "Pulse Point",
    description:
      "AI-powered healthcare monitoring platform with authentication, dashboards, analytics, and responsive design.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://pulse-point-user.vercel.app/",
    github: "https://github.com/anushka29jain",
    color: "from-purple-500 to-pink-500",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Featured Projects
          </h2>
        </motion.div>

        <div className="space-y-12">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="grid lg:grid-cols-2 overflow-hidden rounded-3xl border border-white/10 backdrop-blur-xl bg-white/5"
            >

              {/* Left */}

              <div
                className={`bg-gradient-to-br ${project.color} min-h-[320px] flex items-center justify-center`}
              >
                <h2 className="text-5xl font-black text-white text-center px-6">
                  {project.title}
                </h2>
              </div>

              {/* Right */}

              <div className="p-10">

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="text-slate-300 mt-6 leading-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300 text-sm"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="flex gap-5 mt-10">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 px-6 py-3 rounded-xl transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-slate-600 hover:border-sky-400 px-6 py-3 rounded-xl transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}