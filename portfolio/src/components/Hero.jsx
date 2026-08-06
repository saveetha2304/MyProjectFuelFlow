import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-6 py-20">
      <div className="max-w-4xl text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold tracking-tight mb-4"
        >
          Hi, I'm <span className="text-blue-600">Your Name</span>
        </motion.h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-6 font-medium">
          Artificial Intelligence & Data Science Student | Java Developer
        </p>
        <p className="text-gray-500 max-w-2xl mx-auto mb-8">
          Passionate about building full-stack applications, solving algorithmic problems, and developing clean software.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            View Projects
          </a>
          <a href="#contact" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}