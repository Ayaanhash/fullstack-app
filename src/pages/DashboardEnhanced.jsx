import React, { useEffect, useState, useRef } from 'react';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
// import anime from 'animejs/lib/anime.es.js'; // Temporarily disabled
import * as THREE from 'three';
import { currentUser, activityFeed, classes } from '../data/mockData';
import { useGamificationStore } from '../store/gamificationStore';
import { authAPI, usersAPI, workoutsAPI } from '../services/api';
import { toast } from 'react-toastify';
import './DashboardEnhanced.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DashboardEnhanced = () => {
  const gamification = useGamificationStore();
  const [user, setUser] = useState(authAPI.getCurrentUser() || currentUser);
  
  const [stats, setStats] = useState({
    workouts: gamification.totalWorkouts,
    calories: gamification.totalCalories,
    streak: gamification.streak,
    hours: (gamification.totalWorkouts * 1.5).toFixed(1)
  });

  // Sync with backend on mount
  useEffect(() => {
    syncWithBackend();
  }, []);

  const syncWithBackend = async () => {
    try {
      if (user && user.id !== 'demo-user') {
        // Fetch latest stats from backend
        const userStats = await usersAPI.getStats(user.id);
        
        // Update local gamification store if backend has newer data
        if (userStats.totalWorkouts > gamification.totalWorkouts) {
          // Backend has more recent data, sync it
          setStats({
            workouts: userStats.totalWorkouts,
            calories: userStats.totalCalories,
            streak: userStats.streak,
            hours: userStats.totalHours
          });
        }
      }
    } catch (error) {
      console.log('Using local data (backend not connected)');
    }
  };

  const handleQuickWorkout = async () => {
    // Log a quick workout
    gamification.logWorkout('Quick Workout', 30, 250);
    gamification.updateStreak();
    
    // Update local stats
    const newStats = {
      workouts: gamification.totalWorkouts,
      calories: gamification.totalCalories,
      streak: gamification.streak,
      hours: (gamification.totalWorkouts * 1.5).toFixed(1)
    };
    setStats(newStats);

    // Sync to backend
    try {
      if (user && user.id !== 'demo-user') {
        await workoutsAPI.logWorkout({
          userId: user.id,
          name: 'Quick Workout',
          duration: 30,
          calories: 250,
          type: 'General',
          date: new Date().toISOString()
        });

        await usersAPI.updateStats(user.id, {
          totalWorkouts: gamification.totalWorkouts,
          totalCalories: gamification.totalCalories,
          streak: gamification.streak
        });

        toast.success('🔥 Workout logged and synced! +50 XP');
      } else {
        toast.success('🔥 Workout logged! +50 XP');
      }
    } catch (error) {
      toast.success('🔥 Workout logged locally! +50 XP');
    }
  };
  
  const canvasRef = useRef(null);
  const progressRingRef = useRef(null);

  // Animate stats on mount
  useEffect(() => {
    // anime({
    //   targets: stats,
    //   workouts: 127,
    //   calories: 8543,
    //   streak: 23,
    //   hours: 45.5,
    //   round: 1,
    //   easing: 'easeOutExpo',
    //   duration: 2000,
    //   update: function() {
    //     setStats({...stats});
    //   }
    // });

    // Animate stat cards
    // anime({
    //   targets: '.stat-card',
    //   translateY: [50, 0],
    //   opacity: [0, 1],
    //   delay: anime.stagger(100),
    //   easing: 'easeOutExpo',
    //   duration: 1000
    // });

    // Animate charts
    // anime({
    //   targets: '.chart-container',
    //   scale: [0.8, 1],
    //   opacity: [0, 1],
    //   delay: anime.stagger(150, {start: 300}),
    //   easing: 'easeOutElastic(1, .8)',
    //   duration: 1200
    // });

    // Simple fade-in without anime.js
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100);
    });

    const charts = document.querySelectorAll('.chart-container');
    charts.forEach((chart, index) => {
      setTimeout(() => {
        chart.style.opacity = '1';
        chart.style.transform = 'scale(1)';
      }, 300 + index * 150);
    });
  }, []);

  // Three.js background particles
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

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 30;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      color: 0xA7FF00,
      transparent: true,
      opacity: 0.6
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      
      particlesMesh.rotation.y += 0.001;
      camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.05;
      
      renderer.render(scene, camera);
    };

    animate();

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
    };
  }, []);

  // Chart configurations
  const workoutProgressData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Workouts Completed',
        data: [5, 7, 8, 6, 9, 10, 8],
        fill: true,
        backgroundColor: 'rgba(167, 255, 0, 0.1)',
        borderColor: '#A7FF00',
        borderWidth: 3,
        tension: 0.4,
        pointBackgroundColor: '#A7FF00',
        pointBorderColor: '#000',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }
    ]
  };

  const caloriesData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Calories Burned',
        data: [1800, 2200, 2100, 2400],
        backgroundColor: [
          'rgba(167, 255, 0, 0.8)',
          'rgba(167, 255, 0, 0.6)',
          'rgba(167, 255, 0, 0.4)',
          'rgba(167, 255, 0, 0.9)'
        ],
        borderColor: '#A7FF00',
        borderWidth: 2
      }
    ]
  };

  const exerciseDistributionData = {
    labels: ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Sports'],
    datasets: [
      {
        data: [30, 25, 15, 20, 10],
        backgroundColor: [
          '#A7FF00',
          '#7CC700',
          '#FFFF00',
          '#AADD00',
          '#88BB00'
        ],
        borderColor: '#000',
        borderWidth: 3
      }
    ]
  };

  const performanceRadarData = {
    labels: ['Strength', 'Endurance', 'Flexibility', 'Speed', 'Power'],
    datasets: [
      {
        label: 'Current',
        data: [85, 78, 70, 82, 88],
        backgroundColor: 'rgba(167, 255, 0, 0.2)',
        borderColor: '#A7FF00',
        borderWidth: 3,
        pointBackgroundColor: '#A7FF00',
        pointBorderColor: '#000',
        pointBorderWidth: 2,
        pointRadius: 6
      },
      {
        label: 'Goal',
        data: [90, 85, 80, 90, 95],
        backgroundColor: 'rgba(255, 255, 0, 0.1)',
        borderColor: '#FFFF00',
        borderWidth: 2,
        borderDash: [5, 5],
        pointBackgroundColor: '#FFFF00',
        pointBorderColor: '#000',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#fff',
          font: { size: 12, weight: '600' }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#888' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      },
      y: {
        ticks: { color: '#888' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      }
    }
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#fff',
          font: { size: 12, weight: '600' }
        }
      }
    },
    scales: {
      r: {
        ticks: { 
          color: '#888',
          backdropColor: 'transparent'
        },
        grid: { color: 'rgba(167, 255, 0, 0.2)' },
        pointLabels: { 
          color: '#A7FF00',
          font: { size: 12, weight: '700' }
        }
      }
    }
  };

  return (
    <div className="dashboard-enhanced">
      <canvas ref={canvasRef} className="three-canvas-dashboard"></canvas>

      <div className="dashboard-header">
        <div className="welcome-section">
          <h1 className="welcome-title">
            Welcome Back, <span className="gradient-text">{currentUser.name}</span>
          </h1>
          <p className="welcome-subtitle">Your fitness journey continues here 🔥</p>
          <div className="level-badge">
            Level {gamification.level} • {gamification.xp} XP • {gamification.virtualCurrency} 💎
          </div>
        </div>
        
        <div className="quick-actions">
          <button className="action-btn" onClick={handleQuickWorkout}>
            <span className="icon">🏋️</span>
            <span>Log Workout</span>
          </button>
          <button className="action-btn" onClick={() => window.location.href = '/classes'}>
            <span className="icon">📅</span>
            <span>Book Class</span>
          </button>
          <button className="action-btn" onClick={() => window.location.href = '/ai-coach'}>
            <span className="icon">🤖</span>
            <span>AI Coach</span>
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💪</div>
          <div className="stat-content">
            <div className="stat-value">{stats.workouts}</div>
            <div className="stat-label">Total Workouts</div>
          </div>
          <div className="stat-trend up">↑ 12%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <div className="stat-value">{stats.calories.toLocaleString()}</div>
            <div className="stat-label">Calories Burned</div>
          </div>
          <div className="stat-trend up">↑ 8%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <div className="stat-value">{stats.streak}</div>
            <div className="stat-label">Day Streak</div>
          </div>
          <div className="stat-trend up">↑ 5 days</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <div className="stat-value">{stats.hours}h</div>
            <div className="stat-label">Training Hours</div>
          </div>
          <div className="stat-trend up">↑ 15%</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container large">
          <div className="chart-header">
            <h3 className="chart-title">Weekly Workout Progress</h3>
            <span className="chart-badge">This Week</span>
          </div>
          <div className="chart-content">
            <Line data={workoutProgressData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Calories</h3>
            <span className="chart-badge">Last 4 Weeks</span>
          </div>
          <div className="chart-content">
            <Bar data={caloriesData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Exercise Distribution</h3>
            <span className="chart-badge">All Time</span>
          </div>
          <div className="chart-content">
            <Doughnut data={exerciseDistributionData} options={{...chartOptions, scales: undefined}} />
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Performance Radar</h3>
            <span className="chart-badge">Current vs Goal</span>
          </div>
          <div className="chart-content">
            <Radar data={performanceRadarData} options={radarOptions} />
          </div>
        </div>
      </div>

      <div className="dashboard-bottom">
        <div className="activity-feed-section">
          <h3 className="section-title">Recent Activity</h3>
          <div className="activity-list">
            {activityFeed.slice(0, 5).map((activity, index) => (
              <div key={index} className="activity-item" style={{animationDelay: `${index * 100}ms`}}>
                <div className="activity-icon">{activity.type === 'workout' ? '💪' : activity.type === 'achievement' ? '🏆' : '⭐'}</div>
                <div className="activity-content">
                  <div className="activity-text">{activity.text}</div>
                  <div className="activity-time">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="upcoming-classes-section">
          <h3 className="section-title">Upcoming Classes</h3>
          <div className="classes-list">
            {classes.slice(0, 3).map((classItem, index) => (
              <div key={index} className="class-item" style={{animationDelay: `${index * 100}ms`}}>
                <div className="class-time">
                  <div className="time-value">{classItem.time}</div>
                  <div className="time-label">{classItem.day || 'Today'}</div>
                </div>
                <div className="class-details">
                  <div className="class-name">{classItem.name}</div>
                  <div className="class-trainer">with {classItem.trainer?.name || classItem.trainer}</div>
                </div>
                <button className="class-join-btn">Join</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardEnhanced;
