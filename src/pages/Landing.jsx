import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80',
      title: 'Transform Your Body',
      subtitle: 'Join the ultimate fitness experience'
    },
    {
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80',
      title: 'Expert Training',
      subtitle: 'Work with certified professional trainers'
    },
    {
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80',
      title: 'State-of-the-Art Equipment',
      subtitle: 'Access premium gym facilities'
    },
    {
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80',
      title: 'Achieve Your Goals',
      subtitle: 'Track progress with advanced analytics'
    },
    {
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80',
      title: 'Flexible Classes',
      subtitle: 'Yoga, HIIT, Strength training and more'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLearnMore = () => {
    // Scroll to bottom or show more info
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      <div className="landing-slider">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="slide"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
          >
            <div 
              className="slide-background"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />
            <div className="slide-overlay" />
          </motion.div>
        </AnimatePresence>

        <div className="landing-content">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="logo-container"
          >
            <span className="logo-icon">💪</span>
            <h1 className="logo-text text-gradient">GymVerse</h1>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="slide-text"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2>{slides[currentSlide].title}</h2>
              <p>{slides[currentSlide].subtitle}</p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="landing-actions"
          >
            <button className="btn btn-primary btn-lg" onClick={handleLogin}>
              Login
            </button>
            <button className="btn btn-outline btn-lg" onClick={handleLearnMore}>
              Learn More
            </button>
          </motion.div>

          <div className="slide-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="landing-footer">
          <p>Train. Track. Transform.</p>
        </div>
      </div>
    </div>
  );
}

export default Landing;
