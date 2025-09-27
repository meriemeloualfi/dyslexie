import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Edit3, TowerControl as GameController, Settings, Home, Menu, X, LogIn, LogOut, Trophy, BookText, BarChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { progressService } from '../services/adminService';

interface StudentProgress {
  student_id: string;
  student_name: string;
  total_points: number;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();
  
  useEffect(() => {
    const fetchProgress = async () => {
      if (isAuthenticated && user?.role === 'student') {
        try {
          const response = await progressService.getStudentProgress(user.id);
          const data = response.data as StudentProgress;
          setProgress(data.total_points);
        } catch (error) {
          console.error('Error fetching progress:', error);
        }
      }
    };
    fetchProgress();
    const interval = setInterval(fetchProgress, 5000);
    return () => clearInterval(interval);
  }, [isAuthenticated, user]);

  const navItems = [
    { path: '/', label: 'Accueil', icon: <Home size={20} /> },
    { path: '/reading', label: 'Lecture', icon: <BookOpen size={20} /> },
    { path: '/spelling', label: 'Orthographe', icon: <Edit3 size={20} /> },
    { path: '/word-game', label: 'Jeux', icon: <GameController size={20} /> },
    { path: '/settings', label: 'Paramètres', icon: <Settings size={20} /> },
  ];

  const teacherNavItems = [
    { path: '/teacher/stories', label: 'Histoires', icon: <BookText size={20} /> },
    { path: '/teacher/games', label: 'Jeux', icon: <GameController size={20} /> },
    { path: '/teacher/spelling', label: 'Orthographe', icon: <Edit3 size={20} /> },
    { path: '/progress', label: 'Progression', icon: <BarChart size={20} /> },
  ];
  
  const isActive = (path: string) => location.pathname === path;

  if (isAuthenticated && user?.role === 'teacher') {
    return (
      <nav className="bg-dyslexia-light-card text-dyslexia-light-text dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2 text-xl font-bold text-dyslexia-light-accent dark:text-dyslexia-dark-accent">
                <BookOpen size={24} />
                <span>Dyslexie13</span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {teacherNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-dyslexia-light-active dark:bg-dyslexia-dark-active font-medium'
                      : 'hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
              <button
                onClick={logout}
                className="flex items-center gap-1 px-3 py-2 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
              >
                <LogOut size={20} />
                <span>Déconnexion</span>
              </button>
            </div>

            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden p-2 rounded-md hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active transition"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-dyslexia-light-card dark:bg-dyslexia-dark-card shadow-inner pb-4 px-4">
            <div className="flex flex-col space-y-2">
              {teacherNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-3 rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-dyslexia-light-active dark:bg-dyslexia-dark-active font-medium'
                      : 'hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-3 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
              >
                <LogOut size={20} />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    );
  }

  return (
    <nav className="bg-dyslexia-light-card text-dyslexia-light-text dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-dyslexia-light-accent dark:text-dyslexia-dark-accent">
              <BookOpen size={24} />
              <span>Dyslexie13</span>
            </Link>
            {isAuthenticated && user?.role === 'student' && (
              <div className="flex items-center gap-1 text-dyslexia-light-accent dark:text-dyslexia-dark-accent">
                <Trophy size={20} />
                <span className="font-medium">{progress} PTS</span>
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2 rounded-md hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active transition"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  isActive(item.path)
                    ? 'bg-dyslexia-light-active dark:bg-dyslexia-dark-active font-medium'
                    : 'hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="flex items-center gap-1 px-3 py-2 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
              >
                <LogOut size={20} />
                <span>Déconnexion</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1 px-3 py-2 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
              >
                <LogIn size={20} />
                <span>Connexion</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dyslexia-light-card dark:bg-dyslexia-dark-card shadow-inner pb-4 px-4">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-3 rounded-md transition-colors ${
                  isActive(item.path)
                    ? 'bg-dyslexia-light-active dark:bg-dyslexia-dark-active font-medium'
                    : 'hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-3 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
              >
                <LogOut size={20} />
                <span>Déconnexion</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-3 rounded-md transition-colors hover:bg-dyslexia-light-active dark:hover:bg-dyslexia-dark-active"
                onClick={() => setIsOpen(false)}
              >
                <LogIn size={20} />
                <span>Connexion</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;