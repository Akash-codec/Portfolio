import { motion } from "motion/react";

const experiences = [
  {
    id: 1,
    title: "Web Developer (Intern) @ Zyrixcraft",
    date: "August 2025 - December 2025",
    description:
      "Developed and maintained WordPress websites with performance optimization. Built React-based demo applications using modular component architecture. Designed responsive UI components following clean code practices, and used Git for version control and structured project management.",
    location: "Delhi, India",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold font-sans text-slate-900 dark:text-white mb-4">
          Experience
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </motion.div>

      <div className="relative border-l-4 border-slate-200 dark:border-slate-800 ml-4 md:ml-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="mb-12 pl-6 md:pl-10 relative"
          >
            <div className="absolute w-5 h-5 bg-yellow-400 rounded-full -left-[14px] top-6 border-4 border-white dark:border-slate-900 shadow-sm z-10"></div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all relative overflow-hidden group hover:-translate-y-1">
              <div className="absolute top-0 left-0 w-2 h-full bg-blue-500 group-hover:bg-yellow-400 transition-colors"></div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {exp.title}
              </h3>
              <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 font-mono">
                <span className="flex items-center gap-2">
                  <i className="fas fa-calendar-alt"></i> {exp.date}
                </span>
                <span className="flex items-center gap-2">
                  <i className="fas fa-map-marker-alt"></i> {exp.location}
                </span>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-sans text-base md:text-lg">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
