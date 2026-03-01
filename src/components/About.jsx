import { motion } from "motion/react";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold font-sans text-slate-900 dark:text-white mb-4">
          ABOUT ME
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-3xl shadow-xl dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"></div>
        <div className="space-y-6 text-lg text-slate-700 dark:text-slate-300 font-sans leading-relaxed flex flex-col items-start text-left w-full relative z-10">
          <p className="w-full">
            <motion.span
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-2 py-1 mx-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 font-bold rounded whitespace-nowrap cursor-default shadow-sm hover:shadow-md transition-shadow"
            >
              MCA student
            </motion.span>{" "}
            and{" "}
            <motion.span
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-2 py-1 mx-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 font-bold rounded whitespace-nowrap cursor-default shadow-sm hover:shadow-md transition-shadow"
            >
              MERN Stack Developer
            </motion.span>{" "}
            with hands-on experience building scalable web applications and
            RESTful APIs. Strong foundation in backend development, system
            design, and software engineering principles.
          </p>
          <p className="w-full">
            Interested in developer productivity, automation, and building
            reliable tooling systems. Experienced with{" "}
            <motion.span
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-2 py-1 mx-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-400 font-bold rounded whitespace-nowrap cursor-default shadow-sm hover:shadow-md transition-shadow"
            >
              Git workflows
            </motion.span>
            , containerization, and production deployments.
          </p>
          <p className="w-full">
            Proficient in{" "}
            <motion.span
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-2 py-1 mx-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 font-bold rounded whitespace-nowrap cursor-default shadow-sm hover:shadow-md transition-shadow"
            >
              React.js, Node.js, Express.js, and MongoDB
            </motion.span>
            , combining academic knowledge with practical industry experience to
            deliver responsive, user-centric solutions.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
