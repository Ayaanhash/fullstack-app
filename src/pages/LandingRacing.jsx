import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../racing-theme.css';
import './LandingRacing.css';

const LandingRacing = () => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  const gymImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80',
    'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=1920&q=80',
    'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1920&q=80',
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&q=80',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % gymImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-racing">
      {/* Hero Section with Full-Screen Background */}
      <section className="hero-racing-full">
        {/* Speed Lines Effect */}
        <div className="speed-lines">
          <div className="speed-line"></div>
          <div className="speed-line"></div>
          <div className="speed-line"></div>
          <div className="speed-line"></div>
          <div className="speed-line"></div>
          <div className="speed-line"></div>
        </div>

        {/* Background Image Carousel */}
        <div className="hero-bg-carousel">
          {gymImages.map((img, index) => (
            <div
              key={index}
              className={`hero-bg-image ${index === currentImage ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
          <div className="hero-overlay"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          className="hero-content-racing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
          >
            <span className="badge-text">EST. 2025</span>
          </motion.div>

          <motion.h1
            className="hero-title-racing"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            GYM<span className="racing-text">VERSE</span>
          </motion.h1>

          <motion.div
            className="hero-tagline"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="racing-line-short"></div>
            <p>UNLEASH YOUR FULL POTENTIAL</p>
            <div className="racing-line-short"></div>
          </motion.div>

          <motion.p
            className="hero-subtitle-racing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            PERFORMANCE • POWER • PRECISION
          </motion.p>

          <motion.div
            className="hero-cta-racing"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <button className="btn btn-primary" onClick={() => navigate('/login')}>
              START FREE TRIAL
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="3" strokeLinecap="square"/>
              </svg>
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
              LEARN MORE
            </button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            className="hero-stats"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <div className="stat-item">
              <div className="stat-number neon-text">50K+</div>
              <div className="stat-label">MEMBERS</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number neon-text">200+</div>
              <div className="stat-label">CLASSES</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number neon-text">24/7</div>
              <div className="stat-label">ACCESS</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>SCROLL</span>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-racing features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="racing-text">ELITE</span> FACILITIES
            </h2>
            <div className="racing-line"></div>
            <p className="section-subtitle">WORLD-CLASS EQUIPMENT & TRAINING</p>
          </motion.div>

          <div className="features-grid">
            {[
              { icon: '🏋️', title: 'PREMIUM EQUIPMENT', desc: 'State-of-the-art machines & free weights' },
              { icon: '👥', title: 'EXPERT TRAINERS', desc: 'Certified professionals pushing your limits' },
              { icon: '🎯', title: 'CUSTOM PROGRAMS', desc: 'Personalized training tailored to you' },
              { icon: '⚡', title: 'HIGH-INTENSITY', desc: 'HIIT, CrossFit & combat training' },
              { icon: '🥊', title: 'COMBAT ZONE', desc: 'Boxing, MMA & martial arts classes' },
              { icon: '🧘', title: 'RECOVERY LAB', desc: 'Sauna, ice baths & massage therapy' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
                <div className="feature-accent"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="section-racing membership-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="racing-text">POWER</span> PLANS
            </h2>
            <div className="racing-line"></div>
            <p className="section-subtitle">CHOOSE YOUR PERFORMANCE TIER</p>
          </motion.div>

          <div className="membership-grid">
            {[
              { name: 'STARTER', price: '29', features: ['Basic access', 'Standard equipment', 'Locker room', 'Mobile app'] },
              { name: 'PRO', price: '59', features: ['Full gym access', 'All classes', 'Personal trainer (2x/month)', 'Nutrition plan', 'Recovery zone'], popular: true },
              { name: 'ELITE', price: '99', features: ['Unlimited access', 'Unlimited classes', 'Dedicated trainer', 'Custom programs', 'Priority booking', 'VIP lounge'] },
            ].map((plan, index) => (
              <motion.div
                key={index}
                className={`membership-card ${plan.popular ? 'popular' : ''}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                {plan.popular && <div className="popular-badge">MOST POPULAR</div>}
                <h3 className="membership-name">{plan.name}</h3>
                <div className="membership-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">/MO</span>
                </div>
                <ul className="membership-features">
                  {plan.features.map((feature, i) => (
                    <li key={i}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  SELECT PLAN
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-racing testimonials-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="racing-text">SUCCESS</span> STORIES
            </h2>
            <div className="racing-line"></div>
          </motion.div>

          <div className="testimonials-grid">
            {[
              { name: 'MIKE JOHNSON', role: 'Amateur Boxer', quote: 'Transformed my body and mindset in 6 months. The trainers here are next level!', rating: 5 },
              { name: 'SARAH CHEN', role: 'CrossFit Athlete', quote: 'Best gym I\'ve ever trained at. Equipment is top-tier, community is unmatched.', rating: 5 },
              { name: 'ALEX RIVERA', role: 'Bodybuilder', quote: 'Finally found a place that matches my intensity. Results speak for themselves.', rating: 5 },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="testimonial-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className="testimonial-rating">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-racing cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="cta-title">READY TO <span className="racing-text">DOMINATE?</span></h2>
          <p className="cta-subtitle">JOIN THE ELITE. START YOUR FREE 7-DAY TRIAL.</p>
          <button className="btn btn-primary btn-large" onClick={() => navigate('/login')}>
            CLAIM YOUR TRIAL
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="3" strokeLinecap="square"/>
            </svg>
          </button>
          <p className="cta-note">NO CREDIT CARD REQUIRED • CANCEL ANYTIME</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer-racing">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="footer-brand">GYM<span className="racing-text">VERSE</span></h3>
              <p className="footer-desc">THE ULTIMATE PERFORMANCE FACILITY</p>
            </div>
            <div className="footer-col">
              <h4 className="footer-title">QUICK LINKS</h4>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#membership">Membership</a></li>
                <li><a href="#classes">Classes</a></li>
                <li><a href="#trainers">Trainers</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4 className="footer-title">CONNECT</h4>
              <div className="footer-social">
                <a href="#" className="social-link">IG</a>
                <a href="#" className="social-link">FB</a>
                <a href="#" className="social-link">TW</a>
                <a href="#" className="social-link">YT</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="racing-line"></div>
            <p>© 2025 GYMVERSE. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingRacing;
