import { motion } from "motion/react";
import React from "react";
const catImage = "jjshell.png"

export function About() {
  const skills = [
    {
      category: "Math",
      techs: ["Linear Algebra", "Modular", "Logic", "Calc II", "Vue.js"],
    },
    {
      category: "Coding",
      techs: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL"],
    },
    {
      category: "Chemistry",
      techs: ["Titration", "Synethsis"],
    },
  ];

  const experiences = [
    {
      year: "2026",
      title: "Lab Assistant",
      company: "Drexel University",
      description:
        "Placehold",
    },
    {
      year: "2025",
      title: "Programmer",
      company: "Wolfram Summer Research Program",
      description:
        "Placeholder",
    },
    {
      year: "2021",
      title: "Sales Assistant",
      company: "Steven Singer's Jewelers",
      description:
        "Placeholder",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        <div className="container mx-auto px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl font-mono mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
              </h1>

              <div className="space-y-4 text-gray-300">
                <p>
                I’m a high school student from Philadelphia attending the Grayson School. I am passionate about molecular engineering. My projects range from penetration testing and developing a quantum random number generator to modeling shark electroreceptors. Beyond research, I’m dedicated to advancing climate action and protecting ocean ecosystems. I am currently working on developing a jellyfish mucus analogue for micro-plastic aggregation.
                </p>
                <p>
                  When I'm not coding, you'll find me outdoors with my dog, surfing, or working with my robotics team.
                </p>
                <p>
                  I'm always excited to work on projects that challenge me to grow and learn
                  something new.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <img
                  src={catImage}
                  alt="Pixel art cat"
                  className="relative w-80 h-auto pixelated"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-4xl font-mono mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Skills & Technologies
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="p-6 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl mb-4 text-purple-300">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.techs.map((tech, i) => (
                    <motion.span
                      key={i}
                      className="px-3 py-1 text-sm bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-300"
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(168, 85, 247, 0.2)" }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-4xl font-mono mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Experience
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="relative pl-20 pb-12 last:pb-0"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  {/* Year badge */}
                  <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-mono z-10">
                    {exp.year}
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl">
                    <h3 className="text-xl mb-1 text-purple-300">{exp.title}</h3>
                    <p className="text-purple-400 mb-3 text-sm">at {exp.company}</p>
                    <p className="text-gray-400">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
