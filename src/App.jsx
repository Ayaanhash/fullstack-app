import { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout Components
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

// Page Components
import LandingEnhanced from './pages/LandingEnhanced';
import LandingMinimal from './pages/LandingMinimal';
import LoginRacing from './pages/LoginRacing';
import DashboardEnhanced from './pages/DashboardEnhanced';
import ClassBooking from './pages/ClassBooking';
import Membership from './pages/Membership';
import WorkoutLibrary from './pages/WorkoutLibrary';
import Trainers from './pages/Trainers';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Leaderboard from './pages/Leaderboard';
import AICoach from './pages/AICoach';
import PoseWorkout from './pages/PoseWorkout';

// Context for Theme
export const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gymverse-theme') || 'dark';
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gymverse-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Router>
        <Routes>
          {/* Landing Page - No Layout */}
          <Route path="/" element={<LandingMinimal />} />
          
          {/* Login Page - No Layout */}
          <Route path="/login" element={<LoginRacing />} />
          
          {/* Main App Routes - With Layout */}
          <Route path="/*" element={
            <div className="app-container">
              <Header 
                onToggleSidebar={toggleSidebar}
                onToggleTheme={toggleTheme}
                theme={theme}
              />
              
              <div className="main-wrapper">
                <Sidebar isOpen={sidebarOpen} />
                
                <main className={`content-area ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
                  <Routes>
                    <Route path="/dashboard" element={<DashboardEnhanced />} />
                    <Route path="/classes" element={<ClassBooking />} />
                    <Route path="/membership" element={<Membership />} />
                    <Route path="/workouts" element={<WorkoutLibrary />} />
                    <Route path="/trainers" element={<Trainers />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/ai-coach" element={<AICoach />} />
                    <Route path="/pose-workout" element={<PoseWorkout />} />
                  </Routes>
                </main>
              </div>

              <Footer />
              
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={theme}
              />
            </div>
          } />
        </Routes>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;
