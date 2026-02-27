import { motion } from "motion/react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import React from "react";

export function Contact() {
  const socialLinks = [
    {
      name: "Email",
      icon: Mail,
      href: "mailto:jordana.wilkes@gmail.com",
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/jordanashark",
      color: "from-purple-600 to-blue-600",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/jordana-wilkes-924a7834b/",
      color: "from-blue-600 to-purple-600",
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
              Get in Touch
            </h1>
            <p className="text-xl text-gray-300">
              Have a project in mind or just want to chat? I'd love to hear from you. Drop me a
              message and I'll get back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="p-8 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl">
                <h2 className="text-2xl mb-6 text-purple-300">Send a Message</h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Subject</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Message</label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Social links & info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="p-8 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl">
                <h2 className="text-2xl mb-6 text-purple-300">Connect With Me</h2>

                <div className="space-y-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 bg-gradient-to-r ${link.color} bg-opacity-10 border border-purple-500/30 rounded-lg hover:border-purple-500/50 transition-colors group`}
                      whileHover={{ x: 5 }}
                    >
                      <div className="p-2 bg-purple-500/10 rounded-lg">
                        <link.icon className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-purple-300 group-hover:text-purple-200 transition-colors">
                          {link.name}
                        </h3>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-xl">
                <h2 className="text-2xl mb-4 text-purple-300">Availability</h2>
                <div className="space-y-2 text-gray-300">
                  <p>I'm currently available for:</p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Freelance projects</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Consulting opportunities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Speaking engagements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Collaboration on open-source</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-mono mb-4 text-purple-300">Location</h2>
            <p className="text-gray-300 mb-2">
              Based in the digital realm, working remotely with clients worldwide
            </p>
            <p className="text-gray-400">
              Response time: Usually within 24 hours
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
