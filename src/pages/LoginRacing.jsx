import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { authAPI } from '../services/api';
import '../racing-theme.css';
import './LoginRacing.css';

const LoginRacing = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (activeTab === 'login') {
        // Login
        const data = await authAPI.login({
          email: formData.email,
          password: formData.password
        });
        
        toast.success(`Welcome back, ${data.user.name}!`);
        navigate('/dashboard');
      } else {
        // Sign up
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match!');
          setIsLoading(false);
          return;
        }

        const data = await authAPI.register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        
        toast.success('Account created successfully!');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemo = () => {
    // Demo login without backend
    localStorage.setItem('gymverse_user', JSON.stringify({
      id: 'demo-user',
      name: 'Demo User',
      email: 'demo@gymverse.com',
      membershipType: 'Pro'
    }));
    toast.success('Welcome to Demo Mode!');
    navigate('/dashboard');
  };

  return (
    <div className="login-racing">
      {/* Speed Lines Background */}
      <div className="speed-lines">
        <div className="speed-line"></div>
        <div className="speed-line"></div>
        <div className="speed-line"></div>
        <div className="speed-line"></div>
        <div className="speed-line"></div>
        <div className="speed-line"></div>
      </div>

      {/* Background Pattern */}
      <div className="login-bg-pattern"></div>

      {/* Back to Home */}
      <motion.button
        className="back-btn"
        onClick={() => navigate('/')}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="3" strokeLinecap="square"/>
        </svg>
        BACK
      </motion.button>

      <div className="login-container">
        <motion.div
          className="login-card-racing"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <div className="login-logo">
            <h1>GYM<span className="racing-text">VERSE</span></h1>
            <div className="racing-line-short"></div>
          </div>

          {/* Tabs */}
          <div className="login-tabs">
            <button
              className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              LOGIN
            </button>
            <button
              className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('signup')}
            >
              SIGN UP
            </button>
            <div className={`tab-indicator ${activeTab === 'signup' ? 'right' : ''}`} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {activeTab === 'signup' && (
              <motion.div
                className="form-group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <label htmlFor="name">FULL NAME</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your name"
                  required={activeTab === 'signup'}
                />
              </motion.div>
            )}

            <div className="form-group">
              <label htmlFor="email">EMAIL</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">PASSWORD</label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Enter your password"
                required
              />
            </div>

            {activeTab === 'signup' && (
              <motion.div
                className="form-group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  placeholder="Confirm your password"
                  required={activeTab === 'signup'}
                />
              </motion.div>
            )}

            {activeTab === 'login' && (
              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>REMEMBER ME</span>
                </label>
                <a href="#" className="forgot-link">FORGOT PASSWORD?</a>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-full" disabled={isLoading}>
              {isLoading ? 'PROCESSING...' : (activeTab === 'login' ? 'LOGIN' : 'CREATE ACCOUNT')}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="3" strokeLinecap="square"/>
              </svg>
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button type="button" className="btn btn-secondary btn-full" onClick={handleDemo}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
              </svg>
              TRY DEMO ACCOUNT
            </button>
          </form>

          {/* Features */}
          <div className="login-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>7-DAY FREE TRIAL</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>NO CREDIT CARD</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>CANCEL ANYTIME</span>
            </div>
          </div>
        </motion.div>

        {/* Side Info */}
        <motion.div
          className="login-info"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2>
            TRANSFORM YOUR <span className="racing-text">BODY</span>
          </h2>
          <p>Join 50,000+ members crushing their fitness goals</p>
          
          <div className="info-stats">
            <div className="info-stat">
              <div className="stat-number neon-text">50K+</div>
              <div className="stat-label">Active Members</div>
            </div>
            <div className="info-stat">
              <div className="stat-number neon-text">200+</div>
              <div className="stat-label">Weekly Classes</div>
            </div>
            <div className="info-stat">
              <div className="stat-number neon-text">24/7</div>
              <div className="stat-label">Gym Access</div>
            </div>
          </div>

          <div className="info-features">
            <div className="info-feature">
              <span className="feature-icon-large">🏋️</span>
              <div>
                <h4>Elite Equipment</h4>
                <p>State-of-the-art machines</p>
              </div>
            </div>
            <div className="info-feature">
              <span className="feature-icon-large">👥</span>
              <div>
                <h4>Expert Trainers</h4>
                <p>Certified professionals</p>
              </div>
            </div>
            <div className="info-feature">
              <span className="feature-icon-large">⚡</span>
              <div>
                <h4>Fast Results</h4>
                <p>Proven programs</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginRacing;
