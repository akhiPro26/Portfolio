import { motion } from 'framer-motion';
import { Certification } from '../../types/portfolio';
import { Award, ExternalLink, Calendar } from 'lucide-react';

interface CertificationsProps {
  certifications: Certification[];
}

export const Certifications = ({ certifications }: CertificationsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {certifications.map((cert, idx) => (
        <motion.div 
          key={cert.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group flex flex-col sm:flex-row gap-6 items-center sm:items-start"
        >
          <div className="p-4 bg-amber-50 dark:bg-amber-900/30 rounded-2xl text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform shadow-sm">
            <Award size={32} />
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              {cert.name}
            </h3>
            
            <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">
              {cert.issuer}
            </p>
            
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-6 text-slate-500 dark:text-slate-500 mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{cert.date}</span>
              </div>
            </div>
            
            {cert.link && (
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-xl transition-all shadow-md active:scale-95"
              >
                View Certificate <ExternalLink size={16} />
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
