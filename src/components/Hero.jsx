import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const greetings = [
  "Hi there! 👋",
  "Hola! 🌮",
  "Bonjour! 🥐",
  "Namaste! 🙏",
  "Konnichiwa! 🌸",
  "Ciao! 🍕",
];

const Hero = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-16 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative"
    >
      {/* Left Content */}
      <div className="flex-1 space-y-6 z-10">
        <div className="h-8 overflow-hidden relative w-full flex items-center text-xl font-handwriting text-blue-500 font-bold mb-2">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={greetingIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute whitespace-nowrap"
            >
              {greetings[greetingIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold font-sans tracking-tight text-slate-900 dark:text-white"
        >
          I'm Akash Kumar.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-xl"
        >
          I'm a MERN Stack Developer. I build scalable web applications and
          RESTful APIs using React.js, Node.js, and MongoDB. I'm passionate
          about modern UI/UX principles and creating responsive, user-centric
          solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 pt-4"
        >
          <motion.a
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/Akash-codec"
            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-blue-500 hover:text-blue-500 transition-colors shadow-sm cursor-pointer"
          >
            <i className="fab fa-github text-xl"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="https://linkedin.com/in/akashkumar-4079773a5"
            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-blue-500 hover:text-blue-500 transition-colors shadow-sm cursor-pointer"
          >
            <i className="fab fa-linkedin text-xl"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:akashbay2@gmail.com"
            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-blue-500 hover:text-blue-500 transition-colors shadow-sm cursor-pointer"
          >
            <i className="fas fa-envelope text-xl"></i>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center gap-8 pt-6 relative"
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:bg-blue-600 transition-all hover:-translate-y-1"
          >
            Get in Touch!
          </a>
        </motion.div>
      </div>

      {/* Right Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex-1 relative flex justify-center items-center h-full w-full"
      >
        <div className="relative w-72 md:w-96 bg-slate-200 dark:bg-slate-800 rounded-[2rem] shadow-2xl overflow-hidden border-8 border-white dark:border-slate-900 group">
          <div className="absolute top-0 right-0 w-24 h-8 bg-yellow-300/80 -rotate-45 translate-x-8 -translate-y-2 z-20 backdrop-blur-sm shadow-md"></div>
          <img
            src="/Heroimg.png"
            alt="Akash Kumar"
            className="w-full h-full object-fill transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Floating Decos */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          whileHover={{ scale: 1.2, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          drag
          dragConstraints={{ top: -50, left: -50, right: 50, bottom: 50 }}
          className="absolute top-10 right-10 w-20 h-20 bg-[#66d9ef] rounded-xl border-4 border-slate-900 shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#111] flex items-center justify-center cursor-grab active:cursor-grabbing z-20 hover:shadow-[12px_12px_0px_#000] dark:hover:shadow-[12px_12px_0px_#111] transition-shadow"
        >
          <div className="text-3xl font-bold pointer-events-none">{"{}"}</div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          whileHover={{ scale: 1.2, rotate: -10 }}
          whileTap={{ scale: 0.9 }}
          drag
          dragConstraints={{ top: -50, left: -50, right: 50, bottom: 50 }}
          className="absolute bottom-20 -left-6 w-24 h-24 bg-yellow-400 rounded-xl border-4 border-slate-900 shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#111] flex items-center justify-center cursor-grab active:cursor-grabbing z-20 hover:shadow-[12px_12px_0px_#000] dark:hover:shadow-[12px_12px_0px_#111] transition-shadow"
        >
          <div className="text-4xl text-slate-900 pointer-events-none">
            <i className="fab fa-react"></i>
          </div>
        </motion.div>

        <div className="absolute bottom-0 right-10 bg-pink-500 text-white px-4 py-2 font-mono font-bold text-sm -rotate-6 shadow-lg rounded-md border-2 border-slate-900">
          Junior Code Ninja
        </div>
      </motion.div>

      {/* Tech Badges Background */}
      <div className="absolute bottom-4 left-0 w-full overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex gap-8 whitespace-nowrap opacity-40 dark:opacity-20 pointer-events-none"
        >
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="flex gap-8 items-center text-xl font-mono font-bold text-slate-800 dark:text-slate-400"
            >
              <span className="flex items-center gap-2">
                <i className="fab fa-react text-blue-400"></i> React.js
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <i className="fab fa-node-js text-green-500"></i> Node.js
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <i className="fas fa-leaf text-green-600"></i> MongoDB
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <i className="fab fa-js text-yellow-500"></i> Express
              </span>
              <span>•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
