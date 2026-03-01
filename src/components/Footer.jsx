import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t-4 border-yellow-400 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-white font-mono tracking-tight">
            AKASH KUMAR
          </h3>
          <p className="text-slate-400 font-sans mt-1">MERN Stack Developer</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-slate-300 font-semibold text-sm font-sans">
          <a href="#hero" className="hover:text-yellow-400 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-yellow-400 transition-colors">
            About
          </a>
          <a
            href="#experience"
            className="hover:text-yellow-400 transition-colors"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="hover:text-yellow-400 transition-colors"
          >
            Projects
          </a>
          <a href="#skills" className="hover:text-yellow-400 transition-colors">
            Skills
          </a>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/Akash-codec"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-blue-500 hover:text-white transition-all shadow-md"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://linkedin.com/in/akashkumar-4079773a5"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-blue-600 hover:text-white transition-all shadow-md"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-center items-center gap-4">
        <p className="text-slate-500 text-sm font-mono font-medium">
          © {new Date().getFullYear()} Akash Kumar
        </p>
      </div>
    </footer>
  );
};

export default Footer;
