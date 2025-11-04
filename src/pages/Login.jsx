import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isSignup) {
      toast.success('Account created successfully! Welcome to GymVerse! 🎉');
    } else {
      toast.success('Welcome back to GymVerse! 💪');
    }
    
    // Simulate login and redirect to dashboard
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const handleDemoLogin = () => {
    toast.info('Logging in as Demo User...');
    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-overlay" />
      </div>

      <div className="login-container">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="login-card"
        >
          <div className="login-header">
            <button className="back-btn" onClick={() => navigate('/')}>
              ← Back
            </button>
            <div className="logo-section">
              <span className="logo-icon">💪</span>
              <h1 className="text-gradient">GymVerse</h1>
            </div>
            <p className="tagline">Train. Track. Transform.</p>
          </div>

          <div className="login-tabs">
            <button
              className={`tab ${!isSignup ? 'active' : ''}`}
              onClick={() => setIsSignup(false)}
            >
              Login
            </button>
            <button
              className={`tab ${isSignup ? 'active' : ''}`}
              onClick={() => setIsSignup(true)}
            >
              Sign Up
            </button>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {isSignup && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="form-group"
              >
                <label htmlFor="name">
                  <FaUser /> Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="form-input"
                  required={isSignup}
                />
              </motion.div>
            )}

            <div className="form-group">
              <label htmlFor="email">
                <FaEnvelope /> Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <FaLock /> Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="form-input"
                required
              />
            </div>

            {!isSignup && (
              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-link">Forgot Password?</a>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              {isSignup ? 'Create Account' : 'Login'}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button className="btn btn-outline btn-block" onClick={handleDemoLogin}>
            Try Demo Account
          </button>

          <div className="login-footer">
            <p>
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button 
                className="link-btn"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? 'Login' : 'Sign Up'}
              </button>
            </p>
          </div>
        </motion.div>

        <div className="login-features">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="feature"
          >
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Monitor your fitness journey with advanced analytics</p>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="feature"
          >
            <div className="feature-icon">🏋️</div>
            <h3>Expert Trainers</h3>
            <p>Work with certified professionals to achieve your goals</p>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="feature"
          >
            <div className="feature-icon">🏆</div>
            <h3>Gamification</h3>
            <p>Earn badges, climb leaderboards, and stay motivated</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Login;
