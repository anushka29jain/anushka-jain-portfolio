import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>
            <h2 className="text-3xl font-bold">
              Anushka
              <span className="text-sky-400">.</span>
            </h2>

            <p className="text-slate-400 mt-2">
              Frontend Developer • MERN Stack Developer
            </p>
          </div>

          <div className="flex gap-6 text-2xl">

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

            <button
              onClick={scrollTop}
              className="bg-sky-500 hover:bg-sky-600 p-3 rounded-full transition"
            >
              <FaArrowUp />
            </button>

          </div>

        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-slate-500">

          © {new Date().getFullYear()} Anushka Jain. All rights reserved.

        </div>

      </div>
    </footer>
  );
}