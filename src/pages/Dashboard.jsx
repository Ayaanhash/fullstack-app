import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { FaFire, FaDumbbell, FaTrophy, FaCrown } from 'react-icons/fa';
import { currentUser, activityFeed, classes } from '../data/mockData';
import './Dashboard.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function Dashboard() {
  // Chart data - Workout Progress (Last 7 days)
  const workoutData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Workouts',
      data: [2, 3, 2, 4, 3, 2, 3],
      borderColor: 'rgb(0, 212, 255)',
      backgroundColor: 'rgba(0, 212, 255, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  // Calories burned
  const caloriesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Calories',
      data: [450, 520, 480, 650, 590, 420, 580],
      backgroundColor: 'rgba(255, 51, 102, 0.8)',
      borderRadius: 8
    }]
  };

  // Exercise distribution
  const exerciseData = {
    labels: ['Strength', 'Cardio', 'Yoga', 'HIIT'],
    datasets: [{
      data: [35, 25, 20, 20],
      backgroundColor: [
        'rgba(0, 212, 255, 0.8)',
        'rgba(255, 51, 102, 0.8)',
        'rgba(124, 92, 255, 0.8)',
        'rgba(255, 107, 203, 0.8)'
      ],
      borderWidth: 0
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#fff'
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#fff' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      y: {
        ticks: { color: '#fff' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#fff',
          padding: 15
        }
      }
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {currentUser.name}! 👋</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 212, 255, 0.2)' }}>
            <FaDumbbell style={{ color: 'rgb(0, 212, 255)' }} />
          </div>
          <div className="stat-info">
            <h3>{currentUser.totalWorkouts}</h3>
            <p>Total Workouts</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 51, 102, 0.2)' }}>
            <FaFire style={{ color: 'rgb(255, 51, 102)' }} />
          </div>
          <div className="stat-info">
            <h3>{currentUser.currentStreak}</h3>
            <p>Day Streak</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(124, 92, 255, 0.2)' }}>
            <FaTrophy style={{ color: 'rgb(124, 92, 255)' }} />
          </div>
          <div className="stat-info">
            <h3>{currentUser.points}</h3>
            <p>Total Points</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 215, 0, 0.2)' }}>
            <FaCrown style={{ color: 'rgb(255, 215, 0)' }} />
          </div>
          <div className="stat-info">
            <h3>{currentUser.rank}</h3>
            <p>Rank</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3>Workout Progress</h3>
            <span className="badge badge-success">Last 7 days</span>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <Line data={workoutData} options={chartOptions} />
            </div>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h3>Calories Burned</h3>
            <span className="badge badge-warning">Weekly</span>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <Bar data={caloriesData} options={chartOptions} />
            </div>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h3>Exercise Distribution</h3>
            <span className="badge badge-info">This Month</span>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <Doughnut data={exerciseData} options={doughnutOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-2">
        {/* Activity Feed */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Activity</h3>
          </div>
          <div className="card-body">
            <div className="activity-list">
              {activityFeed.map(activity => (
                <div key={activity.id} className="activity-item">
                  <span className="activity-icon">{activity.icon}</span>
                  <div className="activity-content">
                    <p>{activity.message}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Classes */}
        <div className="card">
          <div className="card-header">
            <h3>Upcoming Classes</h3>
          </div>
          <div className="card-body">
            <div className="upcoming-classes">
              {classes.slice(0, 3).map(cls => (
                <div key={cls.id} className="class-item">
                  <img src={cls.image} alt={cls.title} className="class-thumbnail" />
                  <div className="class-info">
                    <h4>{cls.title}</h4>
                    <p>{cls.trainer.name}</p>
                    <div className="class-meta">
                      <span className="badge">{cls.difficulty}</span>
                      <span>{cls.duration} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
