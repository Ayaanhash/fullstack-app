import { useState, useEffect } from 'react';
import { FaPlay, FaHeart, FaStar, FaClock, FaFire, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { workoutLibrary } from '../data/mockData';
import { useGamificationStore } from '../store/gamificationStore';
import { workoutsAPI, authAPI } from '../services/api';
import './WorkoutLibrary.css';

function WorkoutLibrary() {
  const gamification = useGamificationStore();
  const user = authAPI.getCurrentUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [workouts, setWorkouts] = useState(workoutLibrary);

  // Load workouts from backend
  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const data = await workoutsAPI.getAll();
      if (data && data.length > 0) {
        setWorkouts(data);
      }
    } catch (error) {
      console.log('Using mock workout data');
    }
  };

  const categories = ['All', 'Strength', 'HIIT', 'Yoga', 'Core', 'Cardio'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || workout.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || workout.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const toggleFavorite = (workoutId) => {
    setFavorites(prev => 
      prev.includes(workoutId) 
        ? prev.filter(id => id !== workoutId)
        : [...prev, workoutId]
    );
    toast.success(favorites.includes(workoutId) ? 'Removed from favorites' : 'Added to favorites');
  };

  const startWorkout = async (workout) => {
    // Log workout and earn XP
    const caloriesEstimate = workout.calories || 250;
    gamification.logWorkout(workout.title, workout.duration, caloriesEstimate);
    gamification.addXP(50);
    gamification.updateStreak();
    
    // Sync to backend
    try {
      if (user && user.id !== 'demo-user') {
        await workoutsAPI.logWorkout({
          userId: user.id,
          workoutId: workout.id,
          name: workout.title,
          duration: workout.duration,
          calories: caloriesEstimate,
          type: workout.category,
          date: new Date().toISOString()
        });
        toast.success(`🔥 ${workout.title} started! +50 XP (Synced)`, { position: 'top-center', autoClose: 3000 });
      } else {
        toast.success(`🔥 ${workout.title} started! +50 XP`, { position: 'top-center', autoClose: 3000 });
      }
    } catch (error) {
      toast.success(`🔥 ${workout.title} started! +50 XP (Local)`, { position: 'top-center', autoClose: 3000 });
    }
  };

  return (
    <div className="workout-library">
      <div className="page-header">
        <h1>Workout Library</h1>
        <p>Explore our collection of professional workout videos</p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="card-body">
          <div className="search-filters">
            <div className="search-box">
              <FaSearch />
              <input
                type="text"
                placeholder="Search workouts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="filters">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="form-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select 
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="form-select"
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-results">
            <span>{filteredWorkouts.length} workouts found</span>
          </div>
        </div>
      </div>

      {/* Workout Grid */}
      <div className="workout-grid">
        {filteredWorkouts.map(workout => (
          <div key={workout.id} className="card workout-card">
            <div className="workout-thumbnail">
              <img src={workout.thumbnail} alt={workout.title} />
              <div className="workout-overlay">
                <button className="play-btn">
                  <FaPlay />
                </button>
                <button 
                  className={`favorite-btn ${favorites.includes(workout.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(workout.id)}
                >
                  <FaHeart />
                </button>
              </div>
              <div className="workout-badges">
                <span className={`badge difficulty-${workout.difficulty.toLowerCase()}`}>
                  {workout.difficulty}
                </span>
                <span className="badge badge-outline">
                  <FaClock /> {workout.duration}min
                </span>
              </div>
            </div>

            <div className="card-body">
              <h3>{workout.title}</h3>
              <p className="workout-trainer">{workout.trainer.name}</p>
              <p className="workout-description">{workout.description}</p>

              <div className="workout-stats">
                <div className="stat">
                  <FaFire />
                  <span>{workout.calories} cal</span>
                </div>
                <div className="stat">
                  <FaStar />
                  <span>{workout.rating}</span>
                </div>
                <div className="stat">
                  <span>{workout.views.toLocaleString()} views</span>
                </div>
              </div>

              <div className="workout-tags">
                {workout.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>

              <button 
                className="btn btn-primary btn-block"
                onClick={() => startWorkout(workout)}
              >
                <FaPlay /> Start Workout
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkoutLibrary;
