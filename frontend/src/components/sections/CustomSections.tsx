import { motion } from 'framer-motion';
import { CustomSection } from '../../types/portfolio';

interface CustomSectionsProps {
  customSections: CustomSection[];
}

export const CustomSections = ({ customSections }: CustomSectionsProps) => {
  return (
    <>
      {customSections.map((section, idx) => (
        <section 
          key={section.id} 
          id={section.id}
          className={`py-20 px-4 md:px-8 ${idx % 2 === 0 ? '' : 'bg-slate-50 dark:bg-slate-800/50'}`}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-12 dark:text-white"
            >
              {section.title}
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              {typeof section.content === 'string' ? (
                <p>{section.content}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left mt-8">
                  {section.content.map((item, i) => (
                    <div key={i} className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                      {typeof item === 'string' ? item : JSON.stringify(item)}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
};
