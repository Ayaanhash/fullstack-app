import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import '../minimal-theme.css';
import './LandingMinimal.css';

const LandingMinimal = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    // Smooth scroll
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="landing-minimal">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="scroll-progress" 
        style={{ scaleX: scrollYProgress }}
      />

      {/* Minimal Hero */}
      <section className="hero-minimal" ref={heroRef}>
        <motion.div 
          className="hero-content"
          style={{ y, opacity }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            GYM<span className="text-accent">VERSE</span>
          </motion.h1>
          
          <motion.h2 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            2025 FITNESS PLATFORM
          </motion.h2>

          <motion.p 
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            REDEFINING LIMITS. FIGHTING FOR GAINS. <br/>
            DEFINING A LEGACY IN FITNESS ON AND OFF THE GYM.
          </motion.p>

          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="btn-filled" onClick={() => navigate('/login')}>
              START YOUR JOURNEY
            </button>
            <button className="btn-minimal" onClick={() => navigate('/login')}>
              TRY DEMO
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>SCROLL</span>
          <div className="scroll-line"></div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section section">
        <div className="stats-grid">
          <motion.div 
            className="stat-card card-minimal"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="stat-number text-accent">50K+</h3>
            <p className="stat-label">ACTIVE MEMBERS</p>
          </motion.div>

          <motion.div 
            className="stat-card card-minimal"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="stat-number text-accent">200+</h3>
            <p className="stat-label">WEEKLY CLASSES</p>
          </motion.div>

          <motion.div 
            className="stat-card card-minimal"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="stat-number text-accent">24/7</h3>
            <p className="stat-label">GYM ACCESS</p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <h2 className="section-title">
          It doesn't matter where you <span className="text-accent">start</span>,<br/>
          it's how you <span className="text-accent">progress</span> from there.
        </h2>

        <div className="features-grid grid-2">
          <motion.div 
            className="feature-card image-hover"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800" alt="Workout" />
            <div className="feature-overlay">
              <h3>AI COACH</h3>
              <p>Personalized training powered by GPT-4</p>
            </div>
          </motion.div>

          <motion.div 
            className="feature-card image-hover"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800" alt="Pose Detection" />
            <div className="feature-overlay">
              <h3>POSE DETECTION</h3>
              <p>Real-time form analysis with AI</p>
            </div>
          </motion.div>

          <motion.div 
            className="feature-card image-hover"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800" alt="Classes" />
            <div className="feature-overlay">
              <h3>LIVE CLASSES</h3>
              <p>200+ weekly classes with experts</p>
            </div>
          </motion.div>

          <motion.div 
            className="feature-card image-hover"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800" alt="Gamification" />
            <div className="feature-overlay">
              <h3>GAMIFICATION</h3>
              <p>Earn XP, unlock badges, level up</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="quote-section section">
        <motion.blockquote 
          className="quote"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="quote-text">
            "Since I started training, I've worked tirelessly to make my fitness dreams come true."
          </p>
          <div className="quote-signature text-accent">— GymVerse Members</div>
        </motion.blockquote>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="cta-title">
            ALWAYS BRINGING <span className="text-accent">THE FIGHT</span>
          </h2>
          <p className="cta-subtitle">Join 50,000+ members crushing their fitness goals</p>
          <button className="btn-filled" onClick={() => navigate('/login')}>
            GET STARTED NOW
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer-minimal">
        <div className="footer-content">
          <div className="footer-section">
            <h4>PAGES</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}>DASHBOARD</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/workouts'); }}>WORKOUTS</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/classes'); }}>CLASSES</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/ai-coach'); }}>AI COACH</a>
          </div>

          <div className="footer-section">
            <h4>FOLLOW</h4>
            <a href="#" className="hover-underline">INSTAGRAM</a>
            <a href="#" className="hover-underline">TWITTER</a>
            <a href="#" className="hover-underline">YOUTUBE</a>
            <a href="#" className="hover-underline">TIKTOK</a>
          </div>

          <div className="footer-section">
            <h4>NEWSLETTER</h4>
            <p className="footer-text">Stay updated with latest features</p>
            <div className="newsletter-form">
              <input type="email" placeholder="YOUR EMAIL" />
              <button className="btn-minimal">SUBSCRIBE</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 GymVerse. All rights reserved</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingMinimal;
