import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Get In Touch
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Contact Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8"
          >
            <h3 className="text-3xl font-bold mb-8">
              Let's Connect 👋
            </h3>

            <div className="space-y-8">

              <div className="flex gap-5 items-center">
                <FaEnvelope className="text-sky-400 text-2xl" />
                <div>
                  <p className="text-slate-400">Email</p>
                  <p className="text-white">
                    anushkajain2901@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-center">
                <FaPhone className="text-sky-400 text-2xl" />
                <div>
                  <p className="text-slate-400">Phone</p>
                  <p className="text-white">
                    +91 93117 60561
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-center">
                <FaMapMarkerAlt className="text-sky-400 text-2xl" />
                <div>
                  <p className="text-slate-400">Location</p>
                  <p className="text-white">
                    Gurgaon, India
                  </p>
                </div>
              </div>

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
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-sky-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-sky-400"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none resize-none focus:border-sky-400"
            />

            <button
              type="submit"
              className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl transition"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}
