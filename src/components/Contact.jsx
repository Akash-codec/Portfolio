import { motion } from "motion/react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold font-sans text-slate-900 dark:text-white mb-4">
          GET IN TOUCH
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-linear-to-br from-blue-500 to-cyan-500 rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2"></div>

        <p className="text-2xl md:text-3xl font-bold mb-10 relative z-10 font-sans">
          Let's build something amazing together!
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
          <motion.a
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="https://linkedin.com/in/akashkumar-4079773a5"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-3 cursor-pointer"
          >
            <i className="fab fa-linkedin text-2xl"></i> LinkedIn
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/Akash-codec"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-3 cursor-pointer"
          >
            <i className="fab fa-github text-2xl"></i> GitHub
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:akashbay2@gmail.com"
            className="w-full sm:w-auto px-8 py-4 bg-yellow-400 text-slate-900 rounded-xl font-bold text-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-3 cursor-pointer"
          >
            <i className="fas fa-envelope text-2xl"></i> Email Me
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
