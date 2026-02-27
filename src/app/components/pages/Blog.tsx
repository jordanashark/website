import { motion } from "motion/react";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import React from "react";

export function Blog() {
  const posts = [
    {
      title: "Building Scalable React Applications",
      excerpt:
        "Learn the best practices and patterns for building maintainable and scalable React applications that stand the test of time.",
      date: "February 20, 2026",
      readTime: "8 min read",
      category: "Development",
    },
    {
      title: "The Future of Web Design",
      excerpt:
        "Exploring upcoming trends in web design including AI-assisted design, micro-interactions, and immersive 3D experiences.",
      date: "February 15, 2026",
      readTime: "6 min read",
      category: "Design",
    },
    {
      title: "Mastering Tailwind CSS",
      excerpt:
        "A comprehensive guide to using Tailwind CSS effectively, from basic utilities to advanced customization techniques.",
      date: "February 10, 2026",
      readTime: "10 min read",
      category: "CSS",
    },
    {
      title: "TypeScript Best Practices",
      excerpt:
        "Essential TypeScript patterns and practices that will help you write more robust and maintainable code.",
      date: "February 5, 2026",
      readTime: "7 min read",
      category: "Development",
    },
    {
      title: "Accessibility in Modern Web Apps",
      excerpt:
        "Why accessibility matters and how to build inclusive web applications that work for everyone.",
      date: "January 30, 2026",
      readTime: "9 min read",
      category: "A11y",
    },
    {
      title: "Animation Principles for the Web",
      excerpt:
        "Understanding the fundamentals of web animation and how to create delightful user experiences with motion.",
      date: "January 25, 2026",
      readTime: "11 min read",
      category: "Animation",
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
              Blog
            </h1>
            <p className="text-xl text-gray-300">
              Thoughts on design, development, and everything in between. Sharing knowledge and
              experiences from my journey as a creative developer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog posts */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {posts.map((post, index) => (
              <motion.article
                key={index}
                className="group p-6 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl hover:border-purple-500/50 transition-colors cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-4">
                  <span className="px-3 py-1 text-xs bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-300">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-2xl mb-3 text-purple-300 group-hover:text-purple-200 transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-400 mb-4">{post.excerpt}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-purple-400 group-hover:gap-3 transition-all">
                  <span>Read more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center p-8 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-mono mb-4 text-purple-300">
              Subscribe to My Newsletter
            </h2>
            <p className="text-gray-400 mb-6">
              Get the latest posts delivered right to your inbox. No spam, just quality content.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50"
              />
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
