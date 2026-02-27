import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import React from "react";
const catImage = "jjshell.png"

export function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

        {/* Glowing orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse delay-700" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Working in a Lab!</span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-mono mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Aspiring Biomolecular Engineer
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Creative and innovative computing solutions using the world around us.
              </p>

              <div className="flex gap-4">
                <Link to="/projects">
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center gap-2 group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Projects
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>

                <Link to="/contact">
                  <motion.button
                    className="px-6 py-3 border border-purple-500/50 rounded-lg hover:bg-purple-500/10 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get in Touch
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-4 -left-4 w-24 h-24 border-2 border-purple-500/30 rounded-lg"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-pink-500/30 rounded-lg"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                />

                {/* Cat image */}
                <div className="relative z-10 flex justify-center">
                  <motion.img
                    src={catImage}
                    alt="Pixel art whaleshark"
                    className="w-full max-w-md h-auto pixelated"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick links section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "About Me",
                description: "Learn more about my journey and expertise",
                link: "/about",
                gradient: "from-purple-600/20 to-pink-600/20",
              },
              {
                title: "Projects",
                description: "Check out my latest work and creations",
                link: "/projects",
                gradient: "from-pink-600/20 to-purple-600/20",
              },
              {
                title: "Blog",
                description: "Read my thoughts on design and development",
                link: "/blog",
                gradient: "from-purple-600/20 to-blue-600/20",
              },
            ].map((item, index) => (
              <Link key={index} to={item.link}>
                <motion.div
                  className={`p-6 bg-gradient-to-br ${item.gradient} border border-purple-500/20 rounded-xl hover:border-purple-500/50 transition-colors group`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <h3 className="text-xl mb-2 text-purple-300">{item.title}</h3>
                  <p className="text-gray-400 mb-4">{item.description}</p>
                  <span className="text-purple-400 group-hover:translate-x-2 inline-block transition-transform">
                    Learn more →
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
