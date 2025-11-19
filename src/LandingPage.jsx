import { motion } from "framer-motion";
import { useState } from "react";

export default function LandingPage() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={
        dark ? "dark bg-gray-900 text-gray-100" : "bg-white text-gray-800"
      }
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center py-5 px-6 md:px-12 shadow-md bg-white dark:bg-gray-800 dark:text-gray-100 fixed w-full z-50">
        <h1 className="text-2xl font-bold">ReactLanding</h1>
        <div className="space-x-6 hidden md:flex font-medium">
          <a href="#features" className="hover:text-blue-500">
            Features
          </a>
          <a href="#about" className="hover:text-blue-500">
            About
          </a>
          <a href="#contact" className="hover:text-blue-500">
            Contact
          </a>
        </div>
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:opacity-90"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </nav>

      {/* Hero Section */}
      <section
        className="relative flex flex-col items-center justify-center text-center py-32 px-6 mt-16
        bg-gradient-to-b from-blue-100/60 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-black overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/30 dark:bg-blue-600/20 rounded-full blur-3xl"></div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 text-gray-900 dark:text-white leading-tight"
        >
          Build Stunning Landing Pages
          <span className="text-blue-600 dark:text-blue-400 block">
            With React & Tailwind
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-2xl max-w-2xl mb-8 text-gray-600 dark:text-gray-300"
        >
          Smooth animations. Clean UI. Fully responsive. A complete client-ready
          solution for modern businesses.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-blue-600 text-white rounded-2xl shadow-xl text-lg font-semibold hover:bg-blue-700"
        >
          Start Your Project
        </motion.button>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Super Fast",
              desc: "Optimized React components for maximum performance.",
            },
            {
              title: "Fully Responsive",
              desc: "Looks perfect on every device & screen size.",
            },
            {
              title: "Easy to Customize",
              desc: "Clean code structure for quick modifications.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.img
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            src="https://images.unsplash.com/photo-1522199710521-72d69614c702"
            className="rounded-2xl shadow-2xl border border-gray-200/40 dark:border-gray-700/40"
          />
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-4">About This Service</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              I build professional and high-quality landing pages designed to
              impress your clients.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Clean UI, smooth animations, fast performance & SEO-friendly
              structure included.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Contact Me
        </h2>
        <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 shadow-xl p-10 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 mb-4 rounded-xl border bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 mb-4 rounded-xl border bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <textarea
            placeholder="Message"
            className="w-full p-3 h-32 rounded-xl border bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
          ></textarea>
          <button className="mt-4 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg transition-all text-lg">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-gray-950 text-gray-400 text-sm tracking-wide">
        <p>© 2025 Professional React Landing Page. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
