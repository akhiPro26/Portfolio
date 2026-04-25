import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { PortfolioPage } from './pages/PortfolioPage';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminLogin } from './pages/admin/Login';
import { portfolioService } from './services/portfolio.service';
import { PortfolioData } from './types/portfolio';

function App() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    const portfolioData = portfolioService.getPortfolioData();
    setData(portfolioData);

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Simple auth check for demo
  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const isAuthenticated = sessionStorage.getItem('isAdminAuthenticated') === 'true';
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
  };

  if (!data) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
        <Routes>
          <Route path="/" element={<PortfolioPage data={data} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />} />
          <Route path="/login" element={<AdminLogin />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminDashboard data={data} setData={setData} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;