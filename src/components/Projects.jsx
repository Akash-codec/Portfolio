import { motion } from "motion/react";

const projects = [
  {
    id: 1,
    title: "Resume Builder",
    date: "Personal Project",
    image: "/resume.png",
    description:
      "Full-stack MERN application with JWT authentication, custom REST APIs, and real-time PDF export.",
    location: "Online",
    link: "https://resumebuilderfrontend-v9wv.onrender.com/",
    tech: ["React.js", "Node.js", "Express", "MongoDB"],
  },
  {
    id: 2,
    title: "Roda Beauty E-commerce",
    date: "Personal Project",
    image: "/rodaBeauty.png",
    description:
      "WordPress e-commerce platform using WooCommerce with optimized product management and checkout.",
    location: "Online",
    link: "https://rodabeauty.gt.tc/?i=1",
    tech: ["WordPress", "WooCommerce", "PHP", "CSS3"],
  },
];

const getTechIcon = (tech) => {
  const iconMap = {
    "React.js": "fab fa-react text-[#61DAFB]",
    "Node.js": "fab fa-node-js text-[#339933]",
    Express: "fas fa-server text-slate-500 dark:text-slate-400",
    MongoDB: "fas fa-leaf text-[#47A248]",
    WordPress: "fab fa-wordpress text-[#21759B]",
    WooCommerce: "fas fa-shopping-cart text-[#96588A]",
    PHP: "fab fa-php text-[#777BB4]",
    CSS3: "fab fa-css3-alt text-[#1572B6]",
  };
  return iconMap[tech] || "fas fa-code text-blue-500";
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold font-sans text-slate-900 dark:text-white mb-4">
          Projects
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((proj, index) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-2 transition-all flex flex-col h-full"
          >
            <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 relative shadow-sm">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 relative z-10">
              {proj.title}
            </h3>

            <div className="flex items-center gap-2 text-sm font-semibold text-blue-500 mb-4 font-mono">
              <i className="fas fa-code-branch"></i> {proj.date}
            </div>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-sans text-base grow mb-6">
              {proj.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
              {proj.tech.map((t) => (
                <motion.span
                  whileHover="hover"
                  initial="initial"
                  key={t}
                  className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded font-mono border border-slate-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-600 shadow-sm hover:shadow-md transition-all cursor-default inline-flex items-center"
                >
                  <motion.i
                    variants={{
                      initial: { width: 0, opacity: 0, marginRight: 0 },
                      hover: { width: "auto", opacity: 1, marginRight: 4 },
                    }}
                    className={`${getTechIcon(t)} overflow-hidden`}
                  />
                  <motion.span variants={{ hover: { scale: 1.05 } }}>
                    {t}
                  </motion.span>
                </motion.span>
              ))}
            </div>

            <motion.a
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 dark:bg-blue-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all w-full mt-auto cursor-pointer"
            >
              <i className="fas fa-external-link-alt"></i> Live Demo
            </motion.a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
