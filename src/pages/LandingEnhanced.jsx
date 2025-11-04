import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// import anime from 'animejs/lib/anime.es.js'; // Temporarily disabled
import * as THREE from 'three';
import './LandingEnhanced.css';

const LandingEnhanced = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const canvasRef = useRef(null);
  const particlesRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  const heroImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80',
    'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1920&q=80',
    'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1920&q=80',
  ];

  const features = [
    { icon: '🏋️', title: 'Premium Equipment', desc: '24/7 access to state-of-the-art machines' },
    { icon: '👥', title: 'Expert Trainers', desc: 'Certified professionals to guide you' },
    { icon: '📅', title: 'Flexible Classes', desc: 'Over 100+ classes per week' },
    { icon: '💪', title: 'Group Training', desc: 'Community-driven workouts' },
    { icon: '🎯', title: 'Goal Tracking', desc: 'Advanced analytics dashboard' },
    { icon: '🏆', title: 'Competitions', desc: 'Monthly challenges & rewards' },
  ];

  const membershipTiers = [
    {
      name: 'STARTER',
      price: '29',
      features: ['Gym Access', '2 Classes/Week', 'Basic Equipment', 'Locker'],
      highlight: false
    },
    {
      name: 'PRO',
      price: '59',
      features: ['24/7 Access', 'Unlimited Classes', 'Personal Trainer', 'Nutrition Plan', 'Sauna & Pool'],
      highlight: true
    },
    {
      name: 'ELITE',
      price: '99',
      features: ['Everything in Pro', 'Priority Booking', 'Private Sessions', 'Massage Therapy', 'VIP Lounge'],
      highlight: false
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Fitness Enthusiast',
      text: 'This gym transformed my life. The energy, the equipment, the trainers - everything is world-class!',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'Bodybuilder',
      text: 'Best investment I ever made. The community here pushes you to be your best self every single day.',
      image: 'https://i.pravatar.cc/150?img=12',
      rating: 5
    },
    {
      name: 'Emma Davis',
      role: 'Marathon Runner',
      text: 'The trainers are incredible. They helped me break my personal records and stay injury-free.',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
    'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80',
    'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80',
  ];

  // Three.js 3D Background with particles and shapes
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // Create particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 50;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xA7FF00,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    particlesRef.current = particlesMesh;

    // Create geometric shapes
    const torusGeometry = new THREE.TorusGeometry(3, 0.1, 16, 100);
    const torusMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xA7FF00,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-5, 2, -10);
    scene.add(torus);

    const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
    const boxMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xFFFF00,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const box = new THREE.Mesh(boxGeometry, boxMaterial);
    box.position.set(5, -2, -8);
    scene.add(box);

    const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({ 
      color: 0xA7FF00,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(0, 3, -12);
    scene.add(sphere);

    // Animation variables
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth camera movement
      targetX = mouseX * 0.5;
      targetY = mouseY * 0.5;
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;

      // Rotate particles
      if (particlesRef.current) {
        particlesRef.current.rotation.y += 0.001;
        particlesRef.current.rotation.x += 0.0005;
      }

      // Rotate shapes
      torus.rotation.x += 0.01;
      torus.rotation.y += 0.01;
      box.rotation.x += 0.005;
      box.rotation.y += 0.01;
      sphere.rotation.z += 0.008;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      boxGeometry.dispose();
      boxMaterial.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
    };
  }, []);

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    const moveCursor = (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    window.addEventListener('mousemove', moveCursor);

    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Anime.js animations
  useEffect(() => {
    // Animate hero title
    // anime.timeline()
    //   .add({
    //     targets: '.hero-title .word',
    //     translateY: [100, 0],
    //     opacity: [0, 1],
    //     easing: 'easeOutExpo',
    //     duration: 1200,
    //     delay: anime.stagger(100)
    //   })
    //   .add({
    //     targets: '.hero-subtitle',
    //     translateY: [50, 0],
    //     opacity: [0, 1],
    //     easing: 'easeOutExpo',
    //     duration: 1000
    //   }, '-=800')
    //   .add({
    //     targets: '.hero-cta',
    //     scale: [0, 1],
    //     opacity: [0, 1],
    //     easing: 'easeOutElastic(1, .8)',
    //     duration: 1500
    //   }, '-=500');

    // Simple fade-in without anime.js
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroCta = document.querySelector('.hero-cta');
    
    if (heroTitle) heroTitle.style.opacity = '1';
    if (heroSubtitle) setTimeout(() => heroSubtitle.style.opacity = '1', 400);
    if (heroCta) setTimeout(() => heroCta.style.opacity = '1', 900);

    // Scroll-triggered animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('feature-card')) {
            // anime({
            //   targets: entry.target,
            //   translateY: [100, 0],
            //   opacity: [0, 1],
            //   easing: 'easeOutExpo',
            //   duration: 1000
            // });
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
          if (entry.target.classList.contains('membership-card')) {
            // anime({
            //   targets: entry.target,
            //   scale: [0.8, 1],
            //   opacity: [0, 1],
            //   easing: 'easeOutElastic(1, .8)',
            //   duration: 1200
            // });
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
          }
          if (entry.target.classList.contains('testimonial-card')) {
            // anime({
            //   targets: entry.target,
            //   translateX: [-100, 0],
            //   opacity: [0, 1],
            //   easing: 'easeOutExpo',
            //   duration: 1000,
            //   rotate: ['-5deg', '0deg']
            // });
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0) rotate(0deg)';
          }
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .membership-card, .testimonial-card').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-enhanced">
      {/* Custom Cursor */}
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={cursorDotRef} className="custom-cursor-dot"></div>

      {/* Three.js Canvas */}
      <canvas ref={canvasRef} className="three-canvas"></canvas>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-slider">
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ 
                opacity: index === currentSlide ? 1 : 0,
                scale: index === currentSlide ? 1 : 1.1
              }}
              transition={{ duration: 1 }}
            />
          ))}
        </div>
        
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          <motion.div 
            className="hero-badge"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge-text">⚡ NO LIMITS</span>
          </motion.div>

          <h1 className="hero-title glitch">
            <span className="word">UNLEASH</span>{' '}
            <span className="word gradient-text">YOUR</span>{' '}
            <span className="word">BEAST</span>
          </h1>

          <p className="hero-subtitle">
            PUSH HARDER • TRAIN SMARTER • DOMINATE FASTER
          </p>

          <div className="hero-cta">
            <button className="cta-button primary glitch" onClick={() => navigate('/login')}>
              <span>START FREE TRIAL</span>
              <div className="button-glow"></div>
            </button>
            <button className="cta-button secondary" onClick={() => {
              document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
            }}>
              <span>EXPLORE MORE</span>
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">5000</div>
              <div className="stat-label">Members</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">150</div>
              <div className="stat-label">Classes/Week</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">24</div>
              <div className="stat-label">Hours Open</div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>SCROLL</span>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2 className="section-title">
            ELITE <span className="gradient-text">FACILITIES</span>
          </h2>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
              <div className="feature-line"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Membership Section */}
      <section className="membership-section">
        <div className="section-header">
          <span className="section-tag">PRICING</span>
          <h2 className="section-title">
            MEMBERSHIP <span className="gradient-text">TIERS</span>
          </h2>
        </div>

        <div className="membership-grid">
          {membershipTiers.map((tier, index) => (
            <motion.div 
              key={index}
              className={`membership-card ${tier.highlight ? 'highlight' : ''}`}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {tier.highlight && <div className="popular-badge">MOST POPULAR</div>}
              <h3 className="tier-name">{tier.name}</h3>
              <div className="tier-price">
                <span className="currency">$</span>
                <span className="amount">{tier.price}</span>
                <span className="period">/mo</span>
              </div>
              <ul className="tier-features">
                {tier.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="tier-button">
                {tier.highlight ? 'GET STARTED' : 'CHOOSE PLAN'}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-tag">TESTIMONIALS</span>
          <h2 className="section-title">
            WHAT OUR <span className="gradient-text">MEMBERS</span> SAY
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
              </div>
              <div className="testimonial-author">
                <img src={testimonial.image} alt={testimonial.name} />
                <div>
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="section-header">
          <span className="section-tag">GALLERY</span>
          <h2 className="section-title">
            OUR <span className="gradient-text">SPACE</span>
          </h2>
        </div>

        <div className="gallery-grid" id="bricks-gallery">
          {galleryImages.map((image, index) => (
            <motion.div 
              key={index}
              className="gallery-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <img src={image} alt={`Gallery ${index + 1}`} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-icon">+</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">
            READY TO <span className="gradient-text">TRANSFORM?</span>
          </h2>
          <p className="cta-text">Join thousands of members crushing their fitness goals</p>
          <button className="cta-button primary glitch" onClick={() => navigate('/login')}>
            <span>JOIN NOW - LIMITED SPOTS</span>
            <div className="button-glow"></div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <h3 className="footer-title gradient-text">GYMVERSE</h3>
            <p>Elevate your fitness journey with cutting-edge facilities and expert guidance.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#membership">Membership</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#gallery">Gallery</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>📍 123 Fitness St, Gym City</li>
              <li>📞 (555) 123-4567</li>
              <li>✉️ info@gymverse.com</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">FB</a>
              <a href="#" className="social-link">IG</a>
              <a href="#" className="social-link">TW</a>
              <a href="#" className="social-link">YT</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 GYMVERSE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingEnhanced;
