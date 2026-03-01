import { motion } from "motion/react";

const Education = () => {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="col-span-full"
        >
          <h2 className="text-3xl font-bold font-sans text-slate-900 dark:text-white mb-8 border-b-2 border-slate-200 dark:border-slate-800 pb-4 inline-block text-center w-full">
            EDUCATION
          </h2>

          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 relative overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-bl-full group-hover:bg-blue-500/20 transition-colors"></div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Master of Computer Applications (MCA)
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 font-mono">
                    Indira Gandhi National Open University (IGNOU)
                  </p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-400 font-bold rounded-full text-sm whitespace-nowrap">
                  Jan 2025 - Jan 2027
                </span>
              </div>

              <p className="text-slate-500 font-semibold">
                <i className="fas fa-map-marker-alt text-blue-500"></i> Delhi,
                India
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 relative overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-bl-full group-hover:bg-green-500/20 transition-colors"></div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 font-mono">
                    Indira Gandhi National Open University (IGNOU)
                  </p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-400 font-bold rounded-full text-sm whitespace-nowrap">
                  Jun 2021 - Jun 2024
                </span>
              </div>

              <p className="text-slate-500 font-semibold">
                <i className="fas fa-map-marker-alt text-blue-500"></i> Delhi,
                India
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
