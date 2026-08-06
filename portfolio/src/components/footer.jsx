import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Saveetha</h3>
          <p className="text-sm text-gray-400">Final Year B.Tech AI & Data Science | Java & SQL Developer</p>
        </div>

        <div className="flex space-x-6 text-xl">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">
            <FiGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">
            <FiLinkedin />
          </a>
          <a href="mailto:saveetha2304@gmail.com" className="hover:text-blue-400 transition">
            <FiMail />
          </a>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        © 2026 Saveetha. Built with React, Vite, and Tailwind CSS.
      </div>
    </footer>
  );
}