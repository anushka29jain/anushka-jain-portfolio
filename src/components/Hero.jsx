import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-24 left-20 w-72 h-72 bg-sky-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-sky-400 text-lg mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-8xl font-black leading-tight">
            Anushka
            <br />
            <span className="text-sky-400">
              Jain
            </span>
          </h1>

          <div className="text-3xl mt-8 h-12 text-slate-300 font-semibold">

            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "MERN Stack Developer",
                2000,
                "AI & ML Student",
                2000,
              ]}
              repeat={Infinity}
              speed={45}
            />

          </div>

          <p className="text-slate-400 mt-8 max-w-xl leading-8 text-lg">
            I build modern, responsive, high-performance web
            applications using React, JavaScript and the MERN
            stack with a strong focus on user experience.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-full flex items-center gap-3 transition"
            >
              View Projects
              <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              className="border border-slate-600 hover:border-sky-400 px-8 py-4 rounded-full transition"
            >
              Resume
            </a>

          </div>

          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/anushka29jain"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/anushka29jain/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex justify-center"
        >

          <div className="relative">

            <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-br from-sky-500 via-cyan-400 to-blue-700 p-[2px]">

              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">

                <div className="text-center">

                  <div className="text-8xl mb-6">
                    👩‍💻
                  </div>

                  <h2 className="text-3xl font-bold">
                    Frontend
                  </h2>

                  <p className="text-slate-400 mt-2">
                    React • MERN • AI
                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}