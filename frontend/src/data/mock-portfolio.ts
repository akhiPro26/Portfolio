import { PortfolioData } from '../types/portfolio';

export const initialPortfolioData: PortfolioData = {
  hero: {
    name: "Ashwanti Gaikwad",
    role: "B.Tech in Artificial Intelligence & Data Science",
    bio: "Passionate AI enthusiast and Data Science student based in Pune. I love exploring new technologies and building intelligent systems that can solve real-world problems. Currently pursuing my engineering degree with a focus on machine learning and deep learning.",
    location: "Pune, Maharashtra, India",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
    socialLinks: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      twitter: "https://twitter.com",
      email: "ashwanti@example.com"
    }
  },
  skills: [
    { name: "Python", category: "Languages", level: 90 },
    { name: "C++", category: "Languages", level: 80 },
    { name: "TensorFlow", category: "AI/ML", level: 75 },
    { name: "PyTorch", category: "AI/ML", level: 70 },
    { name: "SQL", category: "Databases", level: 85 },
    { name: "Pandas", category: "Data Science", level: 90 },
    { name: "Scikit-learn", category: "AI/ML", level: 85 },
    { name: "React", category: "Web Dev", level: 70 },
    { name: "Node.js", category: "Web Dev", level: 65 },
    { name: "Tableau", category: "Data Viz", level: 80 }
  ],
  projects: [
    {
      id: "1",
      title: "Crop Disease Detection",
      description: "Developed a CNN-based model to detect and classify diseases in various crops from leaf images with 95% accuracy.",
      image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop",
      techStack: ["Python", "TensorFlow", "OpenCV"],
      githubLink: "https://github.com",
      liveLink: "https://demo.com"
    },
    {
      id: "2",
      title: "Real-time Object Recognition",
      description: "Implemented a YOLOv5 model for real-time object detection on embedded devices.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop",
      techStack: ["Python", "PyTorch", "Flask"],
      githubLink: "https://github.com"
    }
  ],
  researchPapers: [
    {
      id: "1",
      title: "An Analysis of GANs in Medical Imaging",
      authors: "Ashwanti Gaikwad, Dr. S. K. Sharma",
      publication: "International Journal of AI Research",
      date: "2024",
      link: "https://researchgate.net"
    }
  ],
  experience: [
    {
      id: "1",
      title: "Data Science Intern",
      company: "Tech Mahindra",
      period: "May 2024 - July 2024",
      description: [
        "Worked on data cleaning and feature engineering for customer churn prediction.",
        "Improved model accuracy by 12% using ensemble techniques.",
        "Automated data reporting using Python scripts."
      ]
    }
  ],
  education: [
    {
      id: "1",
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "Pune Institute of Computer Technology (PICT)",
      period: "2022 - 2026",
      score: "8.2 CGPA"
    }
  ],
  certifications: [
    {
      id: "1",
      name: "Machine Learning Specialization",
      issuer: "Coursera (DeepLearning.AI)",
      date: "Oct 2023",
      link: "https://coursera.org"
    },
    {
      id: "2",
      name: "Google Data Analytics Certificate",
      issuer: "Google",
      date: "Dec 2023",
      link: "https://coursera.org"
    }
  ],
  contact: {
    email: "ashwanti.gaikwad@example.com",
    phone: "+91 9876543210",
    location: "Pune, Maharashtra, India",
    formEnabled: true
  },
  customSections: []
};
