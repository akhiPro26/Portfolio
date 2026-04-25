import { motion } from 'framer-motion';
import { ResearchPaper } from '../../types/portfolio';
import { FileText, Calendar, ExternalLink } from 'lucide-react';

interface ResearchPapersProps {
  researchPapers: ResearchPaper[];
}

export const ResearchPapers = ({ researchPapers }: ResearchPapersProps) => {
  return (
    <div className="space-y-8">
      {researchPapers.map((paper, idx) => (
        <motion.div 
          key={paper.id}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group"
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-start">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <FileText size={32} />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {paper.title}
                </h3>
                {paper.link && (
                  <a 
                    href={paper.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium rounded-xl hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors"
                  >
                    View Paper <ExternalLink size={14} />
                  </a>
                )}
              </div>
              
              <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                {paper.authors}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-slate-500 dark:text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-blue-600/70 dark:text-blue-400/70">{paper.publication}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{paper.date}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
