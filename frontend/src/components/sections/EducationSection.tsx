import { motion } from 'framer-motion';
import { Education } from '../../types/portfolio';
import { GraduationCap, MapPin, Calendar, Star } from 'lucide-react';

interface EducationProps {
  education: Education[];
}

export const EducationSection = ({ education }: EducationProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {education.map((edu, idx) => (
        <motion.div 
          key={edu.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group"
        >
          <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-2xl text-purple-600 dark:text-purple-400 w-fit mb-6 group-hover:scale-110 transition-transform">
            <GraduationCap size={32} />
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-tight">
            {edu.degree}
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-lg font-medium text-slate-700 dark:text-slate-300">
              <span className="text-purple-600 dark:text-purple-400">{edu.institution}</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-500 dark:text-slate-500">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{edu.period}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400 font-bold border border-purple-100 dark:border-purple-800">
                <Star size={16} />
                <span>{edu.score}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
