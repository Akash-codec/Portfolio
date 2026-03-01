import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Languages",
    icon: "fas fa-code",
    color: "text-yellow-500",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    icon: "fas fa-desktop",
    color: "text-blue-400",
    skills: [
      "React.js",
      "Redux",
      "Tailwind",
      "Framer",
      "Responsive Design",
      "Modern UI/UX Principles",
    ],
  },
  {
    title: "Backend",
    icon: "fas fa-server",
    color: "text-green-500",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "Server-Side Architecture",
    ],
  },
  {
    title: "Database",
    icon: "fas fa-database",
    color: "text-pink-500",
    skills: ["MongoDB", "Schema Design", "Query Optimization"],
  },
  {
    title: "Tools & Tech",
    icon: "fas fa-tools",
    color: "text-purple-500",
    skills: ["Git", "GitHub", "NPM", "WordPress"],
  },
  {
    title: "Deployment & Cloud",
    icon: "fas fa-cloud",
    color: "text-cyan-500",
    skills: ["Vercel", "Render", "Docker", "AWS (EC2, S3, IAM)"],
  },
];

const highlights = [
  {
    title: "Core Expertise",
    icon: "fas fa-laptop-code",
    skills: ["MERN Stack", "Full-Stack Development", "API Development"],
  },
];

const getSkillIcon = (skill, fallbackClass) => {
  const iconMap = {
    "JavaScript (ES6+)": "fab fa-js text-[#F7DF1E]",
    TypeScript: "fas fa-code text-[#3178C6]",
    HTML5: "fab fa-html5 text-[#E34F26]",
    CSS3: "fab fa-css3-alt text-[#1572B6]",
    "React.js": "fab fa-react text-[#61DAFB]",
    Redux: "fas fa-project-diagram text-[#764ABC]",
    Tailwind: "fas fa-wind text-[#06B6D4]",
    Framer: "fas fa-bolt text-[#0055FF]",
    "Responsive Design": "fas fa-mobile-alt text-slate-500 dark:text-slate-400",
    "Modern UI/UX Principles": "fas fa-paint-brush text-purple-500",
    "Node.js": "fab fa-node-js text-[#339933]",
    "Express.js": "fas fa-server text-slate-500 dark:text-slate-400",
    "RESTful API Development": "fas fa-network-wired text-blue-500",
    "Server-Side Architecture": "fas fa-sitemap text-green-500",
    MongoDB: "fas fa-leaf text-[#47A248]",
    "Schema Design": "fas fa-project-diagram text-pink-500",
    "Query Optimization": "fas fa-search-dollar text-yellow-500",
    Git: "fab fa-git-alt text-[#F05032]",
    GitHub: "fab fa-github text-slate-800 dark:text-white",
    NPM: "fab fa-npm text-[#CB3837]",
    WordPress: "fab fa-wordpress text-[#21759B]",
    Vercel: "fas fa-caret-up text-slate-800 dark:text-white",
    Render: "fas fa-cloud-upload-alt text-cyan-500",
    Docker: "fab fa-docker text-[#2496ED]",
    "AWS (EC2, S3, IAM)": "fab fa-aws text-[#FF9900]",
    "MERN Stack": "fas fa-layer-group text-[#61DAFB]",
    "Full-Stack Development": "fas fa-code-branch text-[#339933]",
    "API Development": "fas fa-exchange-alt text-yellow-400",
  };
  return iconMap[skill] || fallbackClass;
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold font-sans text-slate-900 dark:text-white mb-4">
          SKILLS
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 dark:bg-slate-700/50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>

            <div className="flex items-center gap-4 mb-6">
              <div
                className={`w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-3xl ${category.color} shadow-sm border border-slate-200 dark:border-slate-700`}
              >
                <i className={category.icon}></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10">
              {category.skills.map((skill) => (
                <motion.span
                  whileHover="hover"
                  initial="initial"
                  key={skill}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-lg font-mono border border-slate-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-600 shadow-sm hover:shadow-md transition-all cursor-default inline-flex items-center"
                >
                  <motion.i
                    variants={{
                      initial: { width: 0, opacity: 0, marginRight: 0 },
                      hover: { width: "auto", opacity: 1, marginRight: 6 },
                    }}
                    className={`${getSkillIcon(
                      skill,
                      "fas fa-check text-blue-500",
                    )} overflow-hidden`}
                  />
                  <motion.span variants={{ hover: { scale: 1.05 } }}>
                    {skill}
                  </motion.span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {highlights.map((highlight, index) => (
          <motion.div
            key={highlight.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-linear-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 shadow-lg text-white relative overflow-hidden group"
          >
            <div className="absolute -right-10 -bottom-10 opacity-20 text-9xl group-hover:scale-110 transition-transform duration-500">
              <i className={highlight.icon}></i>
            </div>

            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl backdrop-blur-md">
                <i className={highlight.icon}></i>
              </div>
              <h3 className="text-2xl font-bold">{highlight.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10">
              {highlight.skills.map((skill) => (
                <motion.span
                  whileHover="hover"
                  initial="initial"
                  key={skill}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/30 text-white text-sm font-semibold rounded-lg font-mono border border-white/20 shadow-sm hover:shadow-md transition-all backdrop-blur-sm cursor-default inline-flex items-center"
                >
                  <motion.i
                    variants={{
                      initial: { width: 0, opacity: 0, marginRight: 0 },
                      hover: { width: "auto", opacity: 1, marginRight: 6 },
                    }}
                    className={`${getSkillIcon(
                      skill,
                      "fas fa-check text-yellow-300",
                    )} overflow-hidden`}
                  />
                  <motion.span variants={{ hover: { scale: 1.05 } }}>
                    {skill}
                  </motion.span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
