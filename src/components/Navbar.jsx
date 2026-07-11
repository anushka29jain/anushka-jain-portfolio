import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "home",
    "about",
    "skills",
    "projects",
    "contact",
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-white">
          Anushka
          <span className="text-sky-400">.</span>
        </h1>

        {/* Desktop */}

        <ul className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <li key={item}>
              <Link
                to={item}
                smooth={true}
                duration={500}
                offset={-70}
                className="capitalize cursor-pointer text-slate-300 hover:text-sky-400 transition"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900 px-6 py-5 space-y-5">
          {links.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={() => setOpen(false)}
              className="block capitalize text-slate-300 cursor-pointer hover:text-sky-400"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}