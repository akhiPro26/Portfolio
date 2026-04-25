import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Code, Briefcase, GraduationCap, 
  FileText, Award, Mail, Plus, Trash2, 
  Save, LogOut, Moon, Sun, Layout, 
  ChevronRight, ExternalLink, Home,
  LayoutDashboard, Send
} from 'lucide-react';
import { PortfolioData } from '../../types/portfolio';
import { portfolioService } from '../../services/portfolio.service';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminDashboardProps {
  data: PortfolioData;
  setData: (data: PortfolioData) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

export const AdminDashboard = ({ data, setData, toggleTheme, isDarkMode }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState<'hero' | 'skills' | 'projects' | 'experience' | 'education' | 'certifications' | 'research' | 'contact' | 'custom'>('hero');
  const [localData, setLocalData] = useState<PortfolioData>(data);
  const [isSaved, setIsSaved] = useState(false);
  const navigate = useNavigate();

  const handleSave = () => {
    portfolioService.updatePortfolioData(localData);
    setData(localData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    navigate('/login');
  };

  const sidebarItems = [
    { id: 'hero', name: 'Hero / Bio', icon: <User size={20} /> },
    { id: 'skills', name: 'Skills', icon: <Code size={20} /> },
    { id: 'experience', name: 'Experience', icon: <Briefcase size={20} /> },
    { id: 'education', name: 'Education', icon: <GraduationCap size={20} /> },
    { id: 'projects', name: 'Projects', icon: <Layout size={20} /> },
    { id: 'research', name: 'Research Papers', icon: <FileText size={20} /> },
    { id: 'certifications', name: 'Certifications', icon: <Award size={20} /> },
    { id: 'contact', name: 'Contact Info', icon: <Mail size={20} /> },
    { id: 'custom', name: 'Custom Sections', icon: <Plus size={20} /> },
  ];

  const updateField = (section: keyof PortfolioData, field: string, value: any) => {
    setLocalData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

  const addItem = (section: keyof PortfolioData, newItem: any) => {
    setLocalData(prev => ({
      ...prev,
      [section]: [...(prev[section] as any[]), newItem]
    }));
  };

  const removeItem = (section: keyof PortfolioData, id: string) => {
    setLocalData(prev => ({
      ...prev,
      [section]: (prev[section] as any[]).filter((item: any) => item.id !== id)
    }));
  };

  const updateItem = (section: keyof PortfolioData, id: string, updatedItem: any) => {
    setLocalData(prev => ({
      ...prev,
      [section]: (prev[section] as any[]).map((item: any) => item.id === id ? updatedItem : item)
    }));
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Sidebar */}
      <aside className="w-64 md:w-80 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col transition-colors sticky top-0 h-screen">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <LayoutDashboard size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-none">Admin</h1>
              <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wider">Dashboard</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/')} 
              className="flex-1 py-2.5 px-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center gap-2 border border-slate-100 dark:border-slate-700 transition-all active:scale-95"
            >
              <Home size={14} /> View Site
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-100 dark:border-slate-700 transition-all active:scale-95"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
        
        <nav className="flex-grow p-6 overflow-y-auto space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-xl text-sm font-semibold transition-all group ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} transition-colors`}>{item.icon}</span>
                {item.name}
              </div>
              {activeTab === item.id && <ChevronRight size={14} />}
            </button>
          ))}
        </nav>
        
        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-4 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all active:scale-[0.98]"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white capitalize leading-tight mb-2">
                {sidebarItems.find(i => i.id === activeTab)?.name} Settings
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">Update your portfolio information dynamically</p>
            </div>
            
            <button 
              onClick={handleSave}
              className={`flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all active:scale-95 ${isSaved ? 'bg-emerald-500 text-white shadow-emerald-500/25' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/25'}`}
            >
              <Save size={20} />
              {isSaved ? 'All Changes Saved!' : 'Save All Changes'}
            </button>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-none"
            >
              {activeTab === 'hero' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.hero.name}
                        onChange={(e) => updateField('hero', 'name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Professional Role</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.hero.role}
                        onChange={(e) => updateField('hero', 'role', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Short Bio</label>
                    <textarea 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all min-h-[120px] resize-none font-medium leading-relaxed"
                      value={localData.hero.bio}
                      onChange={(e) => updateField('hero', 'bio', e.target.value)}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Location</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.hero.location}
                        onChange={(e) => updateField('hero', 'location', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Profile Image URL</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.hero.image}
                        onChange={(e) => updateField('hero', 'image', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                      <ExternalLink size={18} className="text-blue-500" /> Social Links
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {Object.keys(localData.hero.socialLinks).map((key) => (
                        <div key={key} className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 capitalize">{key} Link</label>
                          <input 
                            className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                            value={(localData.hero.socialLinks as any)[key]}
                            onChange={(e) => {
                              const newLinks = { ...localData.hero.socialLinks, [key]: e.target.value };
                              updateField('hero', 'socialLinks', newLinks);
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-8">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your Skills</h3>
                    <button 
                      onClick={() => addItem('skills', { name: '', category: 'General' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add New Skill
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-6">
                    {localData.skills.map((skill, idx) => (
                      <div key={idx} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-wrap items-end gap-6 group hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                        <div className="flex-1 min-w-[200px] space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Skill Name</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                            value={skill.name}
                            onChange={(e) => {
                              const newSkills = [...localData.skills];
                              newSkills[idx].name = e.target.value;
                              setLocalData({ ...localData, skills: newSkills });
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-[200px] space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Category</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                            value={skill.category}
                            onChange={(e) => {
                              const newSkills = [...localData.skills];
                              newSkills[idx].category = e.target.value;
                              setLocalData({ ...localData, skills: newSkills });
                            }}
                          />
                        </div>
                        <button 
                          onClick={() => {
                            const newSkills = localData.skills.filter((_, i) => i !== idx);
                            setLocalData({ ...localData, skills: newSkills });
                          }}
                          className="p-3 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 border border-red-100 dark:border-red-900/30 mb-0.5 shadow-sm"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Work Experience</h3>
                    <button 
                      onClick={() => addItem('experience', { id: Date.now().toString(), title: '', company: '', period: '', description: [''] })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add New Role
                    </button>
                  </div>
                  
                  {localData.experience.map((exp, idx) => (
                    <div key={exp.id} className="p-10 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative group transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('experience', exp.id)}
                        className="absolute top-6 right-6 p-3 bg-white dark:bg-slate-900 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 border border-slate-100 dark:border-slate-700 shadow-sm"
                      >
                        <Trash2 size={20} />
                      </button>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Job Title</label>
                          <input 
                            className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-semibold shadow-sm"
                            value={exp.title}
                            onChange={(e) => updateItem('experience', exp.id, { ...exp, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Company Name</label>
                          <input 
                            className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-semibold shadow-sm"
                            value={exp.company}
                            onChange={(e) => updateItem('experience', exp.id, { ...exp, company: e.target.value })}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-8">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Period (e.g. 2022 - Present)</label>
                        <input 
                          className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                          value={exp.period}
                          onChange={(e) => updateItem('experience', exp.id, { ...exp, period: e.target.value })}
                        />
                      </div>
                      
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase flex justify-between">
                          Description Points
                          <button 
                            onClick={() => {
                              const newDesc = [...exp.description, ''];
                              updateItem('experience', exp.id, { ...exp, description: newDesc });
                            }}
                            className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <Plus size={12} /> Add Point
                          </button>
                        </label>
                        {exp.description.map((point, i) => (
                          <div key={i} className="flex gap-3">
                            <input 
                              className="flex-grow px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                              value={point}
                              onChange={(e) => {
                                const newDesc = [...exp.description];
                                newDesc[i] = e.target.value;
                                updateItem('experience', exp.id, { ...exp, description: newDesc });
                              }}
                            />
                            <button 
                              onClick={() => {
                                const newDesc = exp.description.filter((_, j) => j !== i);
                                updateItem('experience', exp.id, { ...exp, description: newDesc });
                              }}
                              className="p-3 text-red-400 hover:text-red-600 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-12">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Featured Projects</h3>
                    <button 
                      onClick={() => addItem('projects', { id: Date.now().toString(), title: '', description: '', techStack: [], githubLink: '', image: '' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> New Project
                    </button>
                  </div>
                  
                  {localData.projects.map((project) => (
                    <div key={project.id} className="p-10 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('projects', project.id)}
                        className="absolute top-6 right-6 p-3 bg-white dark:bg-slate-900 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 border border-slate-100 dark:border-slate-700 shadow-sm"
                      >
                        <Trash2 size={20} />
                      </button>
                      
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Project Title</label>
                            <input 
                              className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-bold shadow-sm"
                              value={project.title}
                              onChange={(e) => updateItem('projects', project.id, { ...project, title: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Image URL</label>
                            <input 
                              className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                              value={project.image}
                              onChange={(e) => updateItem('projects', project.id, { ...project, image: e.target.value })}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Description</label>
                          <textarea 
                            className="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all min-h-[100px] resize-none font-medium leading-relaxed shadow-sm"
                            value={project.description}
                            onChange={(e) => updateItem('projects', project.id, { ...project, description: e.target.value })}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Tech Stack (comma separated)</label>
                            <input 
                              className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                              value={project.techStack.join(', ')}
                              onChange={(e) => updateItem('projects', project.id, { ...project, techStack: e.target.value.split(',').map(s => s.trim()) })}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">GitHub Repo Link</label>
                            <input 
                              className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                              value={project.githubLink}
                              onChange={(e) => updateItem('projects', project.id, { ...project, githubLink: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Education History</h3>
                    <button 
                      onClick={() => addItem('education', { id: Date.now().toString(), degree: '', institution: '', period: '', score: '' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add Education
                    </button>
                  </div>
                  
                  {localData.education.map((edu) => (
                    <div key={edu.id} className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative group transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('education', edu.id)}
                        className="absolute top-6 right-6 p-2 bg-white dark:bg-slate-900 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Degree</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-semibold"
                            value={edu.degree}
                            onChange={(e) => updateItem('education', edu.id, { ...edu, degree: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Institution</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={edu.institution}
                            onChange={(e) => updateItem('education', edu.id, { ...edu, institution: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Period</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={edu.period}
                            onChange={(e) => updateItem('education', edu.id, { ...edu, period: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Score/CGPA</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={edu.score}
                            onChange={(e) => updateItem('education', edu.id, { ...edu, score: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'research' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Research Papers</h3>
                    <button 
                      onClick={() => addItem('researchPapers', { id: Date.now().toString(), title: '', authors: '', publication: '', date: '', link: '' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add Paper
                    </button>
                  </div>
                  
                  {localData.researchPapers.map((paper) => (
                    <div key={paper.id} className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative group transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('researchPapers', paper.id)}
                        className="absolute top-6 right-6 p-2 bg-white dark:bg-slate-900 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                      
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Paper Title</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold"
                            value={paper.title}
                            onChange={(e) => updateItem('researchPapers', paper.id, { ...paper, title: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Authors</label>
                            <input 
                              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                              value={paper.authors}
                              onChange={(e) => updateItem('researchPapers', paper.id, { ...paper, authors: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Publication/Journal</label>
                            <input 
                              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                              value={paper.publication}
                              onChange={(e) => updateItem('researchPapers', paper.id, { ...paper, publication: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Date</label>
                            <input 
                              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                              value={paper.date}
                              onChange={(e) => updateItem('researchPapers', paper.id, { ...paper, date: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Link</label>
                            <input 
                              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                              value={paper.link}
                              onChange={(e) => updateItem('researchPapers', paper.id, { ...paper, link: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'certifications' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Certifications</h3>
                    <button 
                      onClick={() => addItem('certifications', { id: Date.now().toString(), name: '', issuer: '', date: '', link: '' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add Certification
                    </button>
                  </div>
                  
                  {localData.certifications.map((cert) => (
                    <div key={cert.id} className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative group transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('certifications', cert.id)}
                        className="absolute top-6 right-6 p-2 bg-white dark:bg-slate-900 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Certification Name</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold"
                            value={cert.name}
                            onChange={(e) => updateItem('certifications', cert.id, { ...cert, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Issuer</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={cert.issuer}
                            onChange={(e) => updateItem('certifications', cert.id, { ...cert, issuer: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Date</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={cert.date}
                            onChange={(e) => updateItem('certifications', cert.id, { ...cert, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Verification Link</label>
                          <input 
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                            value={cert.link}
                            onChange={(e) => updateItem('certifications', cert.id, { ...cert, link: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.contact.email}
                        onChange={(e) => updateField('contact', 'email', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Phone</label>
                      <input 
                        className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                        value={localData.contact.phone}
                        onChange={(e) => updateField('contact', 'phone', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Location</label>
                    <input 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium"
                      value={localData.contact.location}
                      onChange={(e) => updateField('contact', 'location', e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                    <input 
                      type="checkbox" 
                      id="formEnabled"
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      checked={localData.contact.formEnabled}
                      onChange={(e) => updateField('contact', 'formEnabled', e.target.checked)}
                    />
                    <label htmlFor="formEnabled" className="text-sm font-bold text-blue-900 dark:text-blue-300 cursor-pointer">Enable Contact Form on Website</label>
                  </div>
                </div>
              )}

              {activeTab === 'custom' && (
                <div className="space-y-12">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Custom Sections</h3>
                    <button 
                      onClick={() => addItem('customSections', { id: `custom-${Date.now()}`, title: 'New Section', content: 'Section content goes here...', type: 'text' })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm shadow-sm"
                    >
                      <Plus size={18} /> Add New Section
                    </button>
                  </div>
                  
                  {localData.customSections.map((section) => (
                    <div key={section.id} className="p-10 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 relative transition-all hover:border-blue-200 dark:hover:border-blue-900">
                      <button 
                        onClick={() => removeItem('customSections', section.id)}
                        className="absolute top-6 right-6 p-3 bg-white dark:bg-slate-900 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95 border border-slate-100 dark:border-slate-700 shadow-sm"
                      >
                        <Trash2 size={20} />
                      </button>
                      
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Section Title</label>
                          <input 
                            className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-bold shadow-sm"
                            value={section.title}
                            onChange={(e) => updateItem('customSections', section.id, { ...section, title: e.target.value })}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Content Type</label>
                          <select 
                            className="w-full px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all font-medium shadow-sm"
                            value={section.type}
                            onChange={(e) => updateItem('customSections', section.id, { ...section, type: e.target.value as any })}
                          >
                            <option value="text">Simple Text</option>
                            <option value="list">List of Items</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-500 ml-1 uppercase">Content</label>
                          {section.type === 'text' ? (
                            <textarea 
                              className="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all min-h-[150px] resize-none font-medium leading-relaxed shadow-sm"
                              value={section.content as string}
                              onChange={(e) => updateItem('customSections', section.id, { ...section, content: e.target.value })}
                            />
                          ) : (
                            <div className="space-y-4">
                              <p className="text-sm text-slate-500 mb-2">Comma separated list items</p>
                              <textarea 
                                className="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all min-h-[100px] resize-none font-medium leading-relaxed shadow-sm"
                                value={Array.isArray(section.content) ? section.content.join(', ') : ''}
                                onChange={(e) => updateItem('customSections', section.id, { ...section, content: e.target.value.split(',').map(s => s.trim()) })}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {localData.customSections.length === 0 && (
                    <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                      <p className="text-slate-400 font-medium">No custom sections yet. Add one to expand your portfolio.</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};