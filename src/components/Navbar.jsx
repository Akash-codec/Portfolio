import { motion } from "motion/react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#"
          className="text-2xl font-bold font-mono text-slate-900 dark:text-white transition-colors hover:text-blue-500"
        >
          AK
        </a>
        <div className="hidden md:flex gap-6 items-center">
          <a
            href="#hero"
            className="font-semibold text-sm hover:text-blue-500 transition-colors"
          >
            Home
          </a>
          <a
            href="#about"
            className="font-semibold text-sm hover:text-blue-500 transition-colors"
          >
            About
          </a>
          <a
            href="#experience"
            className="font-semibold text-sm hover:text-blue-500 transition-colors"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="font-semibold text-sm hover:text-blue-500 transition-colors"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="font-semibold text-sm hover:text-blue-500 transition-colors"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="px-5 py-2 font-bold text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors shadow-md shadow-blue-500/20"
          >
            Get in Touch!
          </a>
          <button
            onClick={toggleTheme}
            className="p-1 h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <i
              className={`fas ${isDark ? "fa-sun text-yellow-500" : "fa-moon text-slate-100"}`}
            ></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
