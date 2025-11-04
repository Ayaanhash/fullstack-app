import { leaderboard, currentUser } from '../data/mockData';
import { useGamificationStore } from '../store/gamificationStore';
import { FaTrophy, FaMedal, FaStar, FaFire } from 'react-icons/fa';

function Leaderboard() {
  const gamification = useGamificationStore();

  // Add current user to leaderboard dynamically
  const userPosition = {
    rank: leaderboard.length + 1,
    member: currentUser,
    points: gamification.xp,
    workouts: gamification.totalWorkouts,
    streak: gamification.streak
  };

  const getMedalColor = (rank) => {
    if (rank === 1) return '#FFD700';
    if (rank === 2) return '#C0C0C0';
    if (rank === 3) return '#CD7F32';
    return 'transparent';
  };

  return (
    <div style={{ padding: '2rem', marginTop: '70px' }}>
      <div className="page-header">
        <h1><FaTrophy /> Leaderboard</h1>
        <p>Top performers this month</p>
      </div>

      {/* Current User Stats Card */}
      <div className="card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(167, 255, 0, 0.1), rgba(0, 0, 0, 0.5))', border: '2px solid #A7FF00' }}>
        <div className="card-body" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#A7FF00' }}>{gamification.level}</div>
            <div style={{ opacity: 0.8 }}>Level</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#A7FF00' }}>{gamification.xp}</div>
            <div style={{ opacity: 0.8 }}>Total XP</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#A7FF00' }}>{gamification.totalWorkouts}</div>
            <div style={{ opacity: 0.8 }}>Workouts</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#A7FF00' }}>
              <FaFire /> {gamification.streak}
            </div>
            <div style={{ opacity: 0.8 }}>Day Streak</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#A7FF00' }}>{gamification.unlockedBadges.length}</div>
            <div style={{ opacity: 0.8 }}>Badges</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                <th style={{ padding: '1rem' }}>Rank</th>
                <th style={{ padding: '1rem' }}>Member</th>
                <th style={{ padding: '1rem' }}>Points</th>
                <th style={{ padding: '1rem' }}>Workouts</th>
                <th style={{ padding: '1rem' }}>Streak</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => (
                <tr 
                  key={entry.rank}
                  style={{ 
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    background: entry.rank <= 3 ? 'rgba(255,215,0,0.05)' : 'transparent'
                  }}
                >
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {entry.rank <= 3 && (
                        <FaMedal style={{ color: getMedalColor(entry.rank), fontSize: '1.5rem' }} />
                      )}
                      <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>#{entry.rank}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={entry.member.avatar} alt={entry.member.name} className="avatar" />
                      <strong>{entry.member.name}</strong>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className="text-gradient" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                      {entry.points}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{entry.workouts}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className="badge badge-warning">{entry.streak} days</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
