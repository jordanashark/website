import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import React from "react";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with real-time inventory management and payment processing.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      gradient: "from-purple-600/20 to-pink-600/20",
    },
    {
      title: "Social Media Dashboard",
      description:
        "Analytics dashboard for managing multiple social media accounts with AI-powered insights.",
      tags: ["Next.js", "TypeScript", "Tailwind", "OpenAI"],
      gradient: "from-pink-600/20 to-purple-600/20",
    },
    {
      title: "Design System",
      description:
        "A comprehensive component library with accessibility-first approach and dark mode support.",
      tags: ["React", "Storybook", "CSS-in-JS", "A11y"],
      gradient: "from-purple-600/20 to-blue-600/20",
    },
    {
      title: "Portfolio Generator",
      description:
        "AI-powered tool that generates beautiful portfolio websites from user profiles.",
      tags: ["Vue.js", "Python", "TailwindCSS", "GPT-4"],
      gradient: "from-blue-600/20 to-purple-600/20",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task manager with real-time updates and team productivity analytics.",
      tags: ["React", "Firebase", "Material-UI", "WebSocket"],
      gradient: "from-purple-600/20 to-pink-600/20",
    },
    {
      title: "Creative Portfolio",
      description:
        "An immersive 3D portfolio experience showcasing creative work with WebGL animations.",
      tags: ["Three.js", "React", "GSAP", "WebGL"],
      gradient: "from-pink-600/20 to-blue-600/20",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl font-mono mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </h1>
            <p className="text-xl text-gray-300">
              A collection of projects I've worked on. From web applications to design systems,
              each project represents a unique challenge and learning experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className={`group relative p-6 bg-gradient-to-br ${project.gradient} border border-purple-500/20 rounded-xl hover:border-purple-500/50 transition-colors overflow-hidden`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 transition-all duration-300" />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl text-purple-300">{project.title}</h3>
                    <div className="flex gap-2">
                      <motion.button
                        className="p-2 bg-purple-500/10 border border-purple-500/30 rounded-lg hover:bg-purple-500/20 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="w-4 h-4 text-purple-400" />
                      </motion.button>
                      <motion.button
                        className="p-2 bg-purple-500/10 border border-purple-500/30 rounded-lg hover:bg-purple-500/20 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="w-4 h-4 text-purple-400" />
                      </motion.button>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-purple-500/10 border border-purple-500/30 rounded text-purple-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-mono mb-4 text-purple-300">
              Let's Build Something Amazing
            </h2>
            <p className="text-gray-400 mb-8">
              Have a project in mind? I'd love to hear about it and discuss how we can work
              together.
            </p>
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
