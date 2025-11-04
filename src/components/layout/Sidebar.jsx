import { NavLink } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaCalendarAlt, 
  FaCreditCard, 
  FaDumbbell,
  FaUsers,
  FaComments,
  FaTrophy,
  FaCog,
  FaRobot,
  FaCamera
} from 'react-icons/fa';
import './Sidebar.css';

function Sidebar({ isOpen }) {
  const navItems = [
    { path: '/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/ai-coach', icon: <FaRobot />, label: 'AI Coach', badge: 'NEW' },
    { path: '/pose-workout', icon: <FaCamera />, label: 'Pose Workout', badge: 'AI' },
    { path: '/classes', icon: <FaCalendarAlt />, label: 'Classes' },
    { path: '/membership', icon: <FaCreditCard />, label: 'Membership' },
    { path: '/workouts', icon: <FaDumbbell />, label: 'Workouts' },
    { path: '/trainers', icon: <FaUsers />, label: 'Trainers' },
    { path: '/community', icon: <FaComments />, label: 'Community' },
    { path: '/leaderboard', icon: <FaTrophy />, label: 'Leaderboard' },
    { path: '/settings', icon: <FaCog />, label: 'Settings' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
