import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaBrain,
  FaRocket,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaLaptopCode />,
    value: "2+",
    title: "Major Projects",
  },
  {
    icon: <FaCode />,
    value: "200+",
    title: "Coding Problems",
  },
  {
    icon: <FaBrain />,
    value: "10+",
    title: "Technologies",
  },
  {
    icon: <FaRocket />,
    value: "3+",
    title: "Hackathons",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.7}}
          className="text-center mb-20"
        >
          <p className="text-sky-400 font-semibold">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{opacity:0,x:-80}}
            whileInView={{opacity:1,x:0}}
            viewport={{once:true}}
            transition={{duration:.7}}
          >

            <h3 className="text-4xl font-bold mb-8">
              Frontend Developer &
              <span className="text-sky-400">
                {" "}AI & ML Student
              </span>
            </h3>

            <p className="text-slate-300 leading-8 mb-6">
              I'm Anushka Jain, a passionate Frontend Developer
              pursuing B.Tech in Artificial Intelligence &
              Machine Learning. I enjoy building responsive,
              modern and interactive web applications using
              React, JavaScript and the MERN stack.
            </p>

            <p className="text-slate-300 leading-8">
              I love transforming ideas into real-world
              applications while focusing on clean UI,
              performance and user experience.
            </p>

          </motion.div>

          <motion.div
            initial={{opacity:0,x:80}}
            whileInView={{opacity:1,x:0}}
            viewport={{once:true}}
            transition={{duration:.7}}
            className="grid grid-cols-2 gap-6"
          >

            {stats.map((item,index)=>(

              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-sky-400 hover:-translate-y-2 transition duration-300"
              >

                <div className="text-sky-400 text-4xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-4xl font-bold">
                  {item.value}
                </h3>

                <p className="text-slate-400 mt-3">
                  {item.title}
                </p>

              </div>

            ))}

          </motion.div>

        </div>

      </div>
    </section>
  );
}