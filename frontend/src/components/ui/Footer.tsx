import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

interface FooterProps {
  name: string;
}

export const Footer = ({ name }: FooterProps) => {
  return (
    <footer className="py-12 px-4 md:px-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-3">
          <span className="text-2xl font-bold text-slate-900 dark:text-white group">
            <span className="text-blue-600">Ashwanti</span>
            <span className="hidden sm:inline">.dev</span>
          </span>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110 shadow-sm active:scale-95">
            <Github size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110 shadow-sm active:scale-95">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110 shadow-sm active:scale-95">
            <Twitter size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110 shadow-sm active:scale-95">
            <Mail size={20} />
          </a>
        </div>
        
        <div className="text-slate-500 dark:text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
