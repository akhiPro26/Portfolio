import { PortfolioData } from '../types/portfolio';
import { Hero } from '../components/sections/Hero';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { ResearchPapers } from '../components/sections/ResearchPapers';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { EducationSection } from '../components/sections/EducationSection';
import { Certifications } from '../components/sections/Certifications';
import { Contact } from '../components/sections/Contact';
import { Navbar } from '../components/ui/Navbar';
import { CustomSections } from '../components/sections/CustomSections';
import { Footer } from '../components/ui/Footer';
import { motion } from 'framer-motion';

interface PortfolioPageProps {
  data: PortfolioData;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

export const PortfolioPage = ({ data, toggleTheme, isDarkMode }: PortfolioPageProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      
      <main className="flex-grow">
        {/* Dynamic Section Rendering */}
        {data.hero && <Hero data={data.hero} />}
        
        {data.skills && data.skills.length > 0 && (
          <section id="skills" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-800/50">
            <div className="max-w-6xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Skills & Expertise
              </motion.h2>
              <Skills skills={data.skills} />
            </div>
          </section>
        )}

        {data.experience && data.experience.length > 0 && (
          <section id="experience" className="py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Experience
              </motion.h2>
              <ExperienceSection experience={data.experience} />
            </div>
          </section>
        )}

        {data.education && data.education.length > 0 && (
          <section id="education" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-800/50">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Education
              </motion.h2>
              <EducationSection education={data.education} />
            </div>
          </section>
        )}

        {data.projects && data.projects.length > 0 && (
          <section id="projects" className="py-20 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Featured Projects
              </motion.h2>
              <Projects projects={data.projects} />
            </div>
          </section>
        )}

        {data.researchPapers && data.researchPapers.length > 0 && (
          <section id="research" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-800/50">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Research Papers
              </motion.h2>
              <ResearchPapers researchPapers={data.researchPapers} />
            </div>
          </section>
        )}

        {data.certifications && data.certifications.length > 0 && (
          <section id="certifications" className="py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
              >
                Certifications
              </motion.h2>
              <Certifications certifications={data.certifications} />
            </div>
          </section>
        )}

        {data.customSections && data.customSections.length > 0 && (
          <CustomSections customSections={data.customSections} />
        )}

        <section id="contact" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-800/50">
          <div className="max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white"
            >
              Get In Touch
            </motion.h2>
            <Contact contactInfo={data.contact} />
          </div>
        </section>
      </main>

      <Footer name={data.hero.name} />
    </div>
  );
};
